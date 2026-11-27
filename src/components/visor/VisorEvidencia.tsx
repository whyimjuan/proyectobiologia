"use client";

import Link from "next/link";
import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Clock, Users, ShieldCheck, FileText } from "lucide-react";
import {
  CATEGORIAS, EVIDENCIAS, PROPOSICIONES, acontecimientosDe, archivosDe, sujetoPorId, tipoArchivo, type Evidencia,
} from "@/data/caso";
import { ESTADO_EVIDENCIA, Etiqueta } from "@/components/ui";
import { VisorArchivo } from "./VisorArchivo";

/** Ventana completa para examinar una evidencia: documento + metadatos + vínculos. */
export function VisorEvidencia({
  evidencia, lista = EVIDENCIAS, cambiar, cerrar, sala = false,
}: {
  evidencia: Evidencia; lista?: Evidencia[]; cambiar: (id: string) => void; cerrar: () => void;
  /** Modo sala: solo el documento y sus datos de identificación, sin análisis interno. */
  sala?: boolean;
}) {
  const i = lista.findIndex((e) => e.id === evidencia.id);
  const anterior = i > 0 ? lista[i - 1] : null;
  const siguiente = i >= 0 && i < lista.length - 1 ? lista[i + 1] : null;
  const archivos = archivosDe(evidencia);
  const cat = CATEGORIAS.find((c) => c.id === evidencia.categoria);
  const est = ESTADO_EVIDENCIA[evidencia.estado];
  const acont = acontecimientosDe(evidencia.id);
  const props = PROPOSICIONES.filter((p) => p.evidencias.includes(evidencia.id));
  const sujetos = (evidencia.sujetos ?? []).map(sujetoPorId).filter(Boolean);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) cerrar();
      if (e.key === "ArrowLeft" && anterior) cambiar(anterior.id);
      if (e.key === "ArrowRight" && siguiente) cambiar(siguiente.id);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [anterior, siguiente, cambiar, cerrar]);

  const metadatos: [string, React.ReactNode][] = [
    ["Identificador", <span key="i" className="font-mono text-oro2">{evidencia.id}</span>],
    ["Categoría", `${cat?.codigo} · ${cat?.nombre}`],
    ["Fecha", evidencia.fecha || "—"],
    ["Folio", evidencia.folio ? <span key="f" className="font-mono">{evidencia.folio}</span> : "—"],
    ["Emisor", evidencia.fuente || "Por registrar"],
    ["La presenta", evidencia.presenta || "—"],
    ["Archivos", archivos.length ? archivos.map((a) => `${a.split("/").pop()} (${tipoArchivo(a).toUpperCase()})`).join(", ") : "Pendiente de cargar"],
  ];

  return (
    <div role="dialog" aria-modal="true" aria-label={`Evidencia ${evidencia.id}`} className={`fixed inset-0 z-[2000] flex flex-col ${sala ? "hoja !bg-[#e4e4e0]" : "bg-[rgb(6_14_25/0.94)] backdrop-blur-sm"}`}>
      <div className={`flex items-center gap-3 px-6 py-3 ${sala ? "border-b-2 border-[#111] bg-white" : "border-b border-linea"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {sala ? <img src="/img/logo-fgr.png" alt="Fiscalía General de la República" className="h-10 w-auto" /> : <FileText className="text-oro" size={22} />}
        <div className="min-w-0">
          <div className={sala ? "text-[13px] font-bold tracking-[0.08em]" : "font-mono text-[12px] tracking-[0.1em] text-oro2"}>
            {sala ? `SE EXHIBE AL TRIBUNAL${evidencia.presenta ? ` · LA INCORPORA: ${evidencia.presenta.toUpperCase()}` : ""}` : `EVIDENCIA ${i + 1} DE ${lista.length}`}
          </div>
          <div className={sala ? "truncate text-[20px]" : "font-plex truncate text-[18px] font-medium"}>{evidencia.id} · {evidencia.nombre}</div>
        </div>
        {sala ? (
          <span className="text-[14px] text-[#333]">{[evidencia.folio && `Folio ${evidencia.folio}`, evidencia.fecha].filter(Boolean).join(" · ")}</span>
        ) : (
          <Etiqueta clase={est.clase}>{est.texto}</Etiqueta>
        )}
        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => anterior && cambiar(anterior.id)} disabled={!anterior} className="inline-flex items-center gap-1 rounded-md border border-linea2 px-3 py-1.5 text-[13px] text-suave hover:border-oro hover:text-oro2 disabled:opacity-35"><ChevronLeft size={16} /> Anterior</button>
          <button onClick={() => siguiente && cambiar(siguiente.id)} disabled={!siguiente} className="inline-flex items-center gap-1 rounded-md border border-linea2 px-3 py-1.5 text-[13px] text-suave hover:border-oro hover:text-oro2 disabled:opacity-35">Siguiente <ChevronRight size={16} /></button>
          <button onClick={cerrar} className="ml-2 grid h-9 w-9 place-items-center rounded-md border border-linea2 text-suave hover:border-oro hover:text-white" aria-label="Cerrar visor"><X size={19} /></button>
        </div>
      </div>

      <div className={`grid min-h-0 flex-1 gap-5 p-5 ${sala ? "" : "lg:grid-cols-[1fr_360px]"}`}>
        <div className="min-h-0">
          <VisorArchivo key={evidencia.id} archivos={archivos} titulo={`${evidencia.id} · ${evidencia.nombre}`} />
        </div>

        {!sala && <aside className="sin-barra min-h-0 overflow-y-auto pr-1">
          <h3 className="titulo-seccion border-t border-oro pt-3">Metadatos</h3>
          <dl className="mt-2">
            {metadatos.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[105px_1fr] gap-3 border-b border-linea2 py-2 text-[13.5px]">
                <dt className="text-suave">{k}</dt><dd className="break-words">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px] leading-relaxed text-[#dce3ea]">{evidencia.descripcion || "Descripción por registrar."}</p>

          <h3 className="titulo-seccion mt-6 flex items-center gap-2 border-t border-oro pt-3"><Clock size={15} /> Acontecimientos</h3>
          <div className="mt-2 grid gap-1.5">
            {acont.length === 0 && <span className="text-[13px] text-suave">Sin acontecimientos vinculados.</span>}
            {acont.map((a) => (
              <Link key={a.id} href={`/cronologia/#${a.id}`} className="rounded-md border border-linea2 px-3 py-2 text-[13px] hover:border-oro">
                <span className="font-mono text-oro2">{a.id}</span> · {a.titulo}
                <span className="block text-[12px] text-suave">{a.fecha} · {a.lugar}</span>
              </Link>
            ))}
          </div>

          <h3 className="titulo-seccion mt-6 border-t border-oro pt-3">Cargos que acredita</h3>
          <div className="mt-2 grid gap-1.5">
            {props.length === 0 && <span className="text-[13px] text-suave">No vinculada a la matriz probatoria.</span>}
            {props.map((p) => (
              <Link key={p.id} href={`/matriz/#${p.id}`} className="rounded-md border border-linea2 px-3 py-2 text-[13px] leading-snug hover:border-oro">
                <span className="font-mono text-oro2">{p.id}</span> · <b className="font-medium">{p.cargo}</b> <span className="text-suave">({p.fundamento})</span>
              </Link>
            ))}
          </div>

          {sujetos.length > 0 && (
            <>
              <h3 className="titulo-seccion mt-6 flex items-center gap-2 border-t border-oro pt-3"><Users size={15} /> Sujetos</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {sujetos.map((s) => <Link key={s!.id} href={`/sujetos/#${s!.id}`} className="rounded-full border border-linea2 px-3 py-1 text-[13px] hover:border-oro">{s!.nombre}</Link>)}
              </div>
            </>
          )}

          <Link href={`/custodia/#${evidencia.id}`} className="mt-6 flex items-center gap-2 rounded-md border border-oro px-3 py-2 text-[13.5px] text-oro2 hover:bg-[rgb(182_154_101/0.12)]">
            <ShieldCheck size={16} /> Ver cadena de custodia
          </Link>
        </aside>}
      </div>
    </div>
  );
}
