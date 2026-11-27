"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";

function renderBalancedLabel(text, allowTwoLines = false) {
  if (!text) return "";
  if (!allowTwoLines || text.length <= 16 || !text.includes(" ")) {
    return <span className="whitespace-nowrap">{text}</span>;
  }

  const mid = Math.floor(text.length / 2);
  let bestSplit = -1;
  let minDiff = Infinity;

  for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") {
      const diff = Math.abs(i - mid);
      if (diff < minDiff) {
        minDiff = diff;
        bestSplit = i;
      }
    }
  }

  if (bestSplit === -1) {
    return <span className="whitespace-nowrap">{text}</span>;
  }

  const line1 = text.slice(0, bestSplit);
  const line2 = text.slice(bestSplit + 1);

  return (
    <span className="inline-flex flex-col items-center justify-center leading-[1.1] text-center">
      <span className="whitespace-nowrap">{line1}</span>
      <span className="whitespace-nowrap">{line2}</span>
    </span>
  );
}

function SmartReadableSingleRow({ nodes, renderButton, className = "" }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [rowHeight, setRowHeight] = useState("auto");
  const [useTwoLineLabels, setUseTwoLineLabels] = useState(false);

  const totalChars = nodes.reduce((acc, n) => acc + (n.nombre?.length || 0), 0);

  const recalculate = useCallback(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const availableWidth = outer.clientWidth - 16;
    if (availableWidth <= 0) return;

    const estimatedSingleLineWidth = totalChars * 7.8 + nodes.length * 24;
    const needsTwoLineMode =
      totalChars > 95 && estimatedSingleLineWidth * 0.86 > availableWidth;

    if (needsTwoLineMode !== useTwoLineLabels) {
      setUseTwoLineLabels(needsTwoLineMode);
      return;
    }

    const naturalWidth = inner.scrollWidth;

    if (naturalWidth > availableWidth) {
      const newScale = availableWidth / naturalWidth;
      setScale(newScale);
      setRowHeight(`${Math.ceil(inner.offsetHeight * newScale)}px`);
    } else {
      setScale(1);
      setRowHeight("auto");
    }
  }, [nodes.length, totalChars, useTwoLineLabels]);

  useEffect(() => {
    recalculate();

    const observer = new ResizeObserver(() => {
      recalculate();
    });

    if (outerRef.current) observer.observe(outerRef.current);
    if (innerRef.current) observer.observe(innerRef.current);

    window.addEventListener("resize", recalculate);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recalculate);
    };
  }, [recalculate, nodes, useTwoLineLabels]);

  return (
    <div
      ref={outerRef}
      style={{ height: rowHeight }}
      className={`w-full overflow-hidden flex justify-center items-center ${className}`}
    >
      <div
        ref={innerRef}
        style={{
          transform: scale < 1 ? `scale(${scale})` : "none",
          transformOrigin: "center center",
        }}
        className={`inline-flex flex-nowrap items-center justify-center transition-transform duration-75 ${
          useTwoLineLabels
            ? "gap-[clamp(6px,1.1vw,18px)]"
            : "gap-[clamp(10px,1.5vw,24px)]"
        }`}
      >
        {nodes.map((node) => renderButton(node, useTwoLineLabels))}
      </div>
    </div>
  );
}

export default function HeaderDesktop({ user }) {
  const router = useRouter();
  const [menu, setMenu] = useState([]);
  const [selectedChain, setSelectedChain] = useState([]);
  const [vistaActiva, setVistaActiva] = useState("DEPTO");

  const [confirmLogout, setConfirmLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isSuperUser = user?.role === "NIVEL 1";

  const fetchMenu = useCallback(() => {
    if (!user?.username) return;

    fetch(
      `/api/menu?username=${encodeURIComponent(user.username)}&vista=${vistaActiva}`,
      { cache: "no-store" }
    )
      .then((res) => {
        if (res.status === 404 || res.status === 401) {
          // Sesión no encontrada en la base de datos o inválida -> redirigir a login limpiamente
          localStorage.removeItem("usuario_mbc");
          document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
          router.replace("/login");
          return null;
        }
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data || !Array.isArray(data)) return;
        setMenu(data);
      })
      .catch((err) => console.error("Error al cargar menú:", err));
  }, [user, vistaActiva, router]);

  useEffect(() => {
    fetchMenu();

    const handleUpdate = () => {
      fetchMenu();
    };

    window.addEventListener("mbc_system_updated", handleUpdate);
    return () => window.removeEventListener("mbc_system_updated", handleUpdate);
  }, [fetchMenu]);

  useEffect(() => {
    if (menu.length > 0) {
      handleSelect(menu[0], 0);
    } else {
      setSelectedChain([]);
    }
  }, [menu]);

  const handleLogout = () => {
    setLoggingOut(true);
    setTimeout(() => {
      localStorage.removeItem("usuario_mbc");
      document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
      router.replace("/login");
    }, 400);
  };

  const cambiarVista = (nuevaVista) => {
    if (nuevaVista === vistaActiva) return;
    setSelectedChain([]);
    setVistaActiva(nuevaVista);
  };

  const handleSelect = (node, levelIndex) => {
    setSelectedChain((prev) => {
      const newChain = prev.slice(0, levelIndex);
      newChain[levelIndex] = node;
      return newChain;
    });

    if (node.imageName) {
      router.push(`/dashboard?view=${node.imageName}`);
    }

    if (!node.imageName && node.children && node.children.length === 1) {
      handleSelect(node.children[0], levelIndex + 1);
    }
  };

  const rows = [];
  if (menu.length > 0) {
    rows.push({
      level: 0,
      nodes: menu,
      activeNode: selectedChain[0],
    });
  }

  for (let i = 0; i < selectedChain.length; i++) {
    const parent = selectedChain[i];
    if (parent && parent.children && parent.children.length > 0) {
      rows.push({
        level: i + 1,
        nodes: parent.children,
        activeNode: selectedChain[i + 1],
      });
    }
  }

  // Estilos limpios y tenues para todos los niveles
  const getNodeStyleClass = (node, isActive, level) => {
    // 1. MBC -> Café Cuadra
    if (node.tipoEspecial === "mbc") {
      return isActive
        ? "text-[#78350f] border-b-2 border-[#78350f] font-black"
        : "text-[#92400e]/80 border-b-2 border-transparent hover:text-[#78350f] font-bold";
    }
    // 2. ESQUEMA -> Azul Ejecutivo
    if (node.tipoEspecial === "esquema") {
      return isActive
        ? "text-blue-700 border-b-2 border-blue-700 font-black"
        : "text-blue-600/75 border-b-2 border-transparent hover:text-blue-700 font-bold";
    }
    // 3. Nivel 0 (Raíz)
    if (level === 0) {
      return isActive
        ? "text-stone-800 border-b-2 border-stone-700 font-black"
        : "text-gray-400 border-b-2 border-transparent hover:text-gray-700 font-bold";
    }
    // 4. Subniveles (1, 2, 3...) -> Sin fondo gris al seleccionar, únicamente la línea inferior debajo del texto
    return isActive
      ? "text-stone-900 border-b-2 border-stone-700 font-extrabold"
      : "text-gray-400 border-b-2 border-transparent hover:text-gray-800 font-semibold";
  };

  return (
    <div className="flex flex-col w-full bg-white shadow-xs z-50 select-none">
      {/* BARRA SUPERIOR COMPACTA */}
      <div className="w-full border-b border-gray-100 py-1.5 px-3">
        <div className="flex items-center justify-between w-full gap-2 whitespace-nowrap">
          {/* LADO IZQUIERDO: Selector de vista */}
          <div className="flex-1 flex items-center justify-start min-w-0">
            {isSuperUser && (
              <div className="inline-flex items-center bg-stone-100 p-0.5 rounded-md border border-stone-200/80 shrink-0">
                <button
                  onClick={() => cambiarVista("DEPTO")}
                  style={{ fontSize: "clamp(8.5px, 0.72vw, 10px)" }}
                  className={`font-bold uppercase tracking-wider px-2.5 py-0.5 rounded transition-all cursor-pointer whitespace-nowrap ${
                    vistaActiva === "DEPTO"
                      ? "bg-stone-800 text-white shadow-2xs"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Por Departamento
                </button>
                <button
                  onClick={() => cambiarVista("PUESTO")}
                  style={{ fontSize: "clamp(8.5px, 0.72vw, 10px)" }}
                  className={`font-bold uppercase tracking-wider px-2.5 py-0.5 rounded transition-all cursor-pointer whitespace-nowrap ${
                    vistaActiva === "PUESTO"
                      ? "bg-stone-800 text-white shadow-2xs"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Por Puesto
                </button>
              </div>
            )}
          </div>

          {/* CENTRO: Logos compactos */}
          <div
            className="flex items-center justify-center gap-3 cursor-pointer shrink-0"
            onClick={() => {
              if (menu.length > 0) handleSelect(menu[0], 0);
            }}
          >
            <img
              src="/img/GPTW.webp"
              alt="GPTW"
              style={{ height: "clamp(26px, 2.2vw, 34px)" }}
              className="w-auto opacity-90"
            />
            <img
              src="/img/01_Cuadra.webp"
              alt="Cuadra"
              style={{ height: "clamp(18px, 1.6vw, 24px)" }}
              className="w-auto"
            />
          </div>

          {/* LADO DERECHO: Perfil y Salir */}
          <div className="flex-1 flex items-center justify-end gap-2.5 min-w-0">
            <div className="flex flex-col items-end truncate">
              <span
                style={{ fontSize: "clamp(8.5px, 0.72vw, 10px)" }}
                className="font-extrabold text-gray-700 uppercase leading-tight truncate"
              >
                {user?.nombre}
              </span>
              {user?.puesto && (
                <span
                  style={{ fontSize: "clamp(7.5px, 0.65vw, 9px)" }}
                  className="font-medium text-stone-500 uppercase leading-tight truncate"
                >
                  {user.puesto}
                </span>
              )}
            </div>

            {!confirmLogout ? (
              <button
                onClick={() => setConfirmLogout(true)}
                style={{ fontSize: "clamp(8px, 0.68vw, 9px)" }}
                className="font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-red-600/80 text-red-600 hover:bg-red-50 transition cursor-pointer shrink-0"
              >
                Salir
              </button>
            ) : (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setConfirmLogout(false)}
                  style={{ fontSize: "clamp(8px, 0.68vw, 9px)" }}
                  className="font-bold uppercase px-1.5 py-0.5 text-gray-500 hover:text-gray-800 cursor-pointer"
                  disabled={loggingOut}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  style={{ fontSize: "clamp(8px, 0.68vw, 9px)" }}
                  className={`font-bold uppercase px-2 py-0.5 rounded text-white cursor-pointer ${
                    loggingOut
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {loggingOut ? "Saliendo..." : "Confirmar"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FILAS DINÁMICAS DE MENÚ: MISMO LENGUAJE VISUAL LIMPIO Y COMPACTO A LO ALTO */}
      {rows.map((row, idx) => {
        const isRoot = row.level === 0;
        const bgRowClass =
          row.level === 0
            ? "bg-white border-b border-gray-100 py-1 px-3"
            : row.level % 2 === 1
            ? "bg-stone-50/80 border-b border-stone-200/60 py-0.5 px-3"
            : "bg-white border-b border-stone-200/60 py-0.5 px-3";

        return (
          <SmartReadableSingleRow
            key={idx}
            nodes={row.nodes}
            className={bgRowClass}
            renderButton={(node, useTwoLineLabels) => {
              const isActive = row.activeNode?.id === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => handleSelect(node, row.level)}
                  style={{
                    fontSize: isRoot
                      ? "clamp(10px, 0.82vw, 11.5px)"
                      : "clamp(9.5px, 0.76vw, 11px)",
                    letterSpacing: isRoot ? "0.08em" : "0.04em",
                  }}
                  className={`uppercase px-2 py-0.5 cursor-pointer transition-all shrink-0 flex items-center justify-center ${getNodeStyleClass(
                    node,
                    isActive,
                    row.level
                  )}`}
                >
                  {renderBalancedLabel(node.nombre, useTwoLineLabels)}
                </button>
              );
            }}
          />
        );
      })}
    </div>
  );
}
