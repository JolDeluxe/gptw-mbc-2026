import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { getUserFromToken } from "@/app/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const usernameParam = searchParams.get("username");
    const vistaParam = (searchParams.get("vista") || "DEPTO").toUpperCase();

    let dbUser = null;

    if (usernameParam) {
      dbUser = await prisma.user.findUnique({
        where: { username: usernameParam },
        include: {
          permisos: {
            include: {
              menuNode: true,
            },
          },
        },
      });
    }

    if (!dbUser) {
      const userFromToken = await getUserFromToken();
      if (userFromToken) {
        // Buscar por id o por username por si la BD se volvió a sembrar y cambiaron los IDs autoincrementales
        dbUser =
          (await prisma.user.findUnique({
            where: { id: userFromToken.id },
            include: {
              permisos: {
                include: {
                  menuNode: true,
                },
              },
            },
          })) ||
          (userFromToken.username
            ? await prisma.user.findUnique({
                where: { username: userFromToken.username },
                include: {
                  permisos: {
                    include: {
                      menuNode: true,
                    },
                  },
                },
              })
            : null);
      }
    }

    if (!dbUser) {
      return NextResponse.json({ error: "Usuario no existe o sesión expirada" }, { status: 404 });
    }

    const allNodes = await prisma.menuNode.findMany({
      orderBy: { orden: "asc" },
    });

    // =========================================================================
    // 1. SUPERUSUARIOS (NIVEL 1: Director General 100 & Gerencia Capital Humano 400)
    // Tienen el selector de vista para alternar entre "DEPTO" y "PUESTO"
    // =========================================================================
    if (dbUser.role === "NIVEL 1") {
      const nodesForView = allNodes.filter((n) => n.vista === vistaParam);

      function buildFullViewTree(parentId: number | null): any[] {
        return nodesForView
          .filter((n) => n.parentId === parentId)
          .map((n) => {
            const children = buildFullViewTree(n.id);
            return {
              id: n.id,
              codigo: n.codigo,
              vista: n.vista,
              nombre: n.nombre,
              orden: n.orden,
              imageName: n.imageName,
              tipoEspecial: n.tipoEspecial,
              children: children.length > 0 ? children : undefined,
            };
          });
      }

      return NextResponse.json(buildFullViewTree(null));
    }

    // =========================================================================
    // 2. DEMÁS USUARIOS (GERENCIAS, JEFATURAS AZULES, PUESTOS ROJOS)
    // No requieren selector de vista separado.
    // Su raíz en el menú son directamente los nodos que tienen asignados en permisos,
    // y debajo de ellos cuelgan sus hijos permitidos (NO sube a los ancestros a los que no tienen acceso,
    // cumpliendo que p.ej. 311 Supervisor de Corte NO tenga acceso a 310 ni a 300 ni a Producción).
    // =========================================================================
    const directPermittedIds = new Set<number>(
      dbUser.permisos.map((p) => p.menuNodeId)
    );

    const allPermittedIds = new Set<number>();

    function addNodeAndDescendants(nodeId: number) {
      allPermittedIds.add(nodeId);
      allNodes
        .filter((n) => n.parentId === nodeId)
        .forEach((child) => addNodeAndDescendants(child.id));
    }

    for (const rootId of directPermittedIds) {
      addNodeAndDescendants(rootId);
    }

    // Si el usuario tiene permisos directos explícitos (por ejemplo ["P_200", "P_210"]):
    // Todos los nodos asignados directamente deben ser considerados raíces visibles horizontales
    // para que aparezcan en una sola línea pareja (ej: Gerencia Administrativa | Jefatura de Contabilidad y Tesorería).
    const directPermittedNodes = allNodes.filter((n) =>
      directPermittedIds.has(n.id)
    );

    const isDirectChildOfAnotherDirect = (nodeId: number) => {
      const node = allNodes.find((n) => n.id === nodeId);
      if (!node || node.parentId === null) return false;
      return directPermittedIds.has(node.parentId);
    };

    // Nodos raíces visibles:
    // 1. Si un nodo fue asignado directamente en permisos: ES RAÍZ si el usuario explícitamente los tiene a ambos
    //    o si su parentId no está en allPermittedIds.
    // 2. Si un nodo es descendiente (no asignado directamente), solo es raíz si su padre no está permitido.
    const rootNodes = allNodes
      .filter((n) => {
        if (!allPermittedIds.has(n.id)) return false;
        if (directPermittedIds.has(n.id)) {
          // Si el usuario tiene más de un permiso directo y este es uno de ellos,
          // lo mostramos en la barra principal si no queremos que se oculte como hijo.
          return true;
        }
        return n.parentId === null || !allPermittedIds.has(n.parentId);
      })
      .sort((a, b) => {
        // Respetar el orden exacto en el que fueron asignados en dbUser.permisos
        const indexA = dbUser.permisos.findIndex((p) => p.menuNodeId === a.id);
        const indexB = dbUser.permisos.findIndex((p) => p.menuNodeId === b.id);
        if (indexA !== -1 && indexB !== -1) {
          return indexA - indexB;
        }
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;

        if (a.vista !== b.vista) {
          return a.vista === "PUESTO" ? -1 : 1;
        }
        return a.orden - b.orden;
      });

    function buildSubTree(parentId: number): any[] {
      return allNodes
        .filter(
          (n) =>
            n.parentId === parentId &&
            allPermittedIds.has(n.id) &&
            !directPermittedIds.has(n.id) // Evitar duplicar en subárbol los que ya pusimos en la barra principal
        )
        .map((n) => {
          const children = buildSubTree(n.id);
          return {
            id: n.id,
            codigo: n.codigo,
            vista: n.vista,
            nombre: n.nombre,
            orden: n.orden,
            imageName: n.imageName,
            tipoEspecial: n.tipoEspecial,
            children: children.length > 0 ? children : undefined,
          };
        });
    }

    const userMenu = rootNodes.map((n) => {
      const children = buildSubTree(n.id);
      return {
        id: n.id,
        codigo: n.codigo,
        vista: n.vista,
        nombre: n.nombre,
        orden: n.orden,
        imageName: n.imageName,
        tipoEspecial: n.tipoEspecial,
        children: children.length > 0 ? children : undefined,
      };
    });

    return NextResponse.json(userMenu);
  } catch (error: any) {
    console.error("Error en GET /api/menu:", error);
    return NextResponse.json(
      { error: "Error interno del servidor", detalle: error?.message },
      { status: 500 }
    );
  }
}
