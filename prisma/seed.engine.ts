import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import * as bcrypt from "bcryptjs";
import {
  ESTRUCTURA_DEPTOS_2026,
  ESTRUCTURA_PUESTOS_2026,
  USUARIOS,
  NodeDefinition,
} from "./seed.data";

const databaseUrl = process.env.DATABASE_URL || "file:./dev.db";

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: databaseUrl }),
});

export async function runSeed() {
  const nodeMapByCodigo = new Map<string, number>();

  async function insertarNodo(
    nodo: Omit<NodeDefinition, "vista">,
    vista: "DEPTO" | "PUESTO",
    parentId: number | null = null
  ) {
    const created = await prisma.menuNode.create({
      data: {
        codigo: nodo.codigo,
        vista: vista,
        nombre: nodo.nombre,
        orden: nodo.orden,
        imageName: nodo.image || null,
        tipoEspecial: nodo.tipoEspecial || null,
        parentId: parentId,
      },
    });

    nodeMapByCodigo.set(nodo.codigo, created.id);

    if (nodo.children && nodo.children.length > 0) {
      for (const child of nodo.children) {
        await insertarNodo(child, vista, created.id);
      }
    }
  }

  // 1. Insertar Árbol de Departamentos
  for (const rootNode of ESTRUCTURA_DEPTOS_2026) {
    await insertarNodo(rootNode, "DEPTO", null);
  }

  // 2. Insertar Árbol de Puestos
  for (const rootNode of ESTRUCTURA_PUESTOS_2026) {
    await insertarNodo(rootNode, "PUESTO", null);
  }

  // 3. Insertar los 42 Usuarios con bcrypt
  for (const user of USUARIOS) {
    const hash = await bcrypt.hash(user.password, 10);

    const permisosData = user.permisos
      .map((cod) => {
        const nodeId = nodeMapByCodigo.get(cod);
        return nodeId ? { menuNodeId: nodeId } : null;
      })
      .filter((p): p is { menuNodeId: number } => p !== null);

    await prisma.user.create({
      data: {
        username: user.username,
        password: hash,
        nombre: user.nombre,
        puesto: user.puesto,
        role: user.role,
        permisos: {
          create: permisosData,
        },
      },
    });
  }
}
