"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDashboard } from "./DashboardContext";

export default function DashboardClient() {
  const searchParams = useSearchParams();
  const { setShowBackground } = useDashboard();

  const file = searchParams.get("view");
  const [resolvedFile, setResolvedFile] = useState(null);

  useEffect(() => {
    if (!file) {
      setResolvedFile(null);
      setShowBackground(true);
      return;
    }

    const isMobile = window.innerWidth < 640;
    setResolvedFile(isMobile ? `M_${file}` : file);
    setShowBackground(false);
  }, [file, setShowBackground]);

  if (!resolvedFile) {
    return <div className="w-full h-full" />;
  }

  // Detectar si estamos viendo el esquema general o diagrama de puestos para darle zoom out y centrado
  const isEsquema =
    resolvedFile.toLowerCase().includes("esquema") ||
    resolvedFile.toLowerCase().includes("diagrama") ||
    resolvedFile === "esquema.jpg";

  return (
    <div
      className={`w-full flex py-4 transition-all ${
        isEsquema ? "justify-center items-center" : "justify-start"
      }`}
    >
      <img
        src={`/api/images?file=${resolvedFile}`}
        alt="Reporte"
        className={`transition-all rounded-lg ${
          isEsquema
            ? "max-h-[82vh] w-auto max-w-full object-contain shadow-md"
            : "w-full max-w-[1500px]"
        }`}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/img/no-image.avif";
        }}
      />
    </div>
  );
}
