"use client";

import { useCallback, useRef, useState } from "react";

/** Marca sobre una página, en coordenadas relativas (0–1) para que no dependa del zoom. */
export type Marca = { x: number; y: number; w: number; h: number; tipo: "resaltar" | "subrayar" };
export type Herramienta = "ninguna" | "resaltar" | "subrayar" | "borrar";

const CLAVE = "agave:marcas";

function leerTodas(): Record<string, Marca[]> {
  try { return JSON.parse(localStorage.getItem(CLAVE) || "{}"); } catch { return {}; }
}

/** Marcas guardadas en este navegador para una página concreta de un archivo. */
export function useMarcas(clave: string) {
  const [todas, setTodas] = useState<Record<string, Marca[]>>(() => (typeof window === "undefined" ? {} : leerTodas()));
  const guardar = useCallback((nuevas: Marca[]) => {
    // Partir de lo guardado (puede haber marcas de otras páginas abiertas en otra pestaña)
    const sig = { ...leerTodas(), [clave]: nuevas };
    if (nuevas.length === 0) delete sig[clave];
    localStorage.setItem(CLAVE, JSON.stringify(sig));
    setTodas(sig);
  }, [clave]);
  return { marcas: todas[clave] ?? [], guardar };
}

const ESTILO: Record<Marca["tipo"], string> = {
  resaltar: "bg-[rgb(255_221_0/0.42)] mix-blend-multiply",
  subrayar: "",
};

/**
 * Capa transparente encima del documento: con «resaltar» o «subrayar» se arrastra para marcar;
 * con «borrar» se toca una marca para quitarla.
 */
export function CapaMarcas({ marcas, guardar, herramienta }: { marcas: Marca[]; guardar: (m: Marca[]) => void; herramienta: Herramienta }) {
  const capa = useRef<HTMLDivElement>(null);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const [borrador, setBorrador] = useState<Marca | null>(null);
  const dibujando = herramienta === "resaltar" || herramienta === "subrayar";

  const punto = (e: React.PointerEvent) => {
    const r = capa.current!.getBoundingClientRect();
    return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
  };
  const rect = (a: { x: number; y: number }, b: { x: number; y: number }): Marca => ({
    x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y), tipo: herramienta === "subrayar" ? "subrayar" : "resaltar",
  });

  return (
    <div
      ref={capa}
      className={`absolute inset-0 ${dibujando ? "cursor-crosshair touch-none" : herramienta === "borrar" ? "" : "pointer-events-none"}`}
      onPointerDown={(e) => {
        if (!dibujando) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        inicio.current = punto(e);
        setBorrador(rect(inicio.current, inicio.current));
      }}
      onPointerMove={(e) => { if (inicio.current) setBorrador(rect(inicio.current, punto(e))); }}
      onPointerUp={(e) => {
        if (!inicio.current) return;
        const m = rect(inicio.current, punto(e));
        inicio.current = null;
        setBorrador(null);
        if (m.tipo === "resaltar" && m.h < 0.012) { m.y = Math.max(0, m.y - 0.009); m.h = 0.018; }
        if (m.w > 0.01) guardar([...marcas, m]);
      }}
    >
      {[...marcas, ...(borrador ? [borrador] : [])].map((m, i) => {
        const esBorrador = borrador !== null && i === marcas.length;
        const caja = { left: `${m.x * 100}%`, top: `${m.y * 100}%`, width: `${m.w * 100}%`, height: `${m.h * 100}%` };
        return (
          <div
            key={i}
            style={caja}
            onClick={herramienta === "borrar" && !esBorrador ? () => guardar(marcas.filter((_, j) => j !== i)) : undefined}
            title={herramienta === "borrar" ? "Quitar esta marca" : undefined}
            className={`absolute ${ESTILO[m.tipo]} ${herramienta === "borrar" ? "cursor-pointer outline-1 outline-[#b3261e] outline-dashed hover:bg-[rgb(179_38_30/0.15)]" : ""} ${esBorrador ? "opacity-70" : ""}`}
          >
            {m.tipo === "subrayar" && <span className="absolute inset-x-0 bottom-0 block h-[3px] translate-y-1/2 rounded-full bg-[#c0182b]" />}
          </div>
        );
      })}
    </div>
  );
}
