"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Leaf, Truck, Ship, Search, User, MapPin, FileText, Scale } from "lucide-react";
import { ACONTECIMIENTOS, PROPOSICIONES, evidenciaPorId, type Acontecimiento, type Corroboracion } from "@/data/caso";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";
import { useHash } from "@/lib/useHash";
import { Bandera } from "@/components/Bandera";
import { Chip, EncabezadoPagina, Etiqueta } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

export const ICONO_ACONTECIMIENTO: Record<Acontecimiento["icono"], React.ComponentType<{ size?: number; className?: string }>> = {
  agave: Leaf, camion: Truck, barco: Ship, inspeccion: Search, detencion: User,
};

export function Cronologia() {
  const [hash, setHash] = useHash();
  const [filtro, setFiltro] = useState<Corroboracion | "todos">("todos");
  const [evAbierta, setEvAbierta] = useState<string | null>(null);

  // Desplazar al acontecimiento indicado en la URL (/cronologia/#AC-03)
  useEffect(() => {
    if (hash.startsWith("AC-")) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [hash]);

  const lista = ACONTECIMIENTOS.filter((a) => filtro === "todos" || a.corroboracion === filtro);
  const ev = evAbierta ? evidenciaPorId(evAbierta) : null;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EXPEDIENTE · ACS-2026-001" titulo="Cronología" subtitulo="Secuencia de acontecimientos de la Operación Agave.">
        <Chip activo={filtro === "todos"} onClick={() => setFiltro("todos")}>Todos ({ACONTECIMIENTOS.length})</Chip>
        {(Object.keys(ETIQUETA_CORROBORACION) as Corroboracion[]).map((c) => (
          <Chip key={c} activo={filtro === c} onClick={() => setFiltro(c)}>
            {c === "documentado" ? "Documentados" : c === "declarado" ? "Declarados" : "Pendientes"} ({ACONTECIMIENTOS.filter((a) => a.corroboracion === c).length})
          </Chip>
        ))}
      </EncabezadoPagina>

      <p className="text-[13.5px] text-suave">
        Las fechas sin día corresponden a periodos: el expediente no proporciona la fecha exacta. Los acontecimientos son
        afirmaciones de la Fiscalía sujetas a prueba.
      </p>

      <ol className="relative ml-[22px] border-l-2 border-[rgb(220_196_143/0.35)]">
        {lista.map((a) => {
          const i = ACONTECIMIENTOS.indexOf(a);
          const I = ICONO_ACONTECIMIENTO[a.icono];
          const c = ETIQUETA_CORROBORACION[a.corroboracion];
          const marcado = hash === a.id;
          const props = PROPOSICIONES.filter((p) => p.acontecimientos.includes(a.id));
          return (
            <li key={a.id} id={a.id} className="relative pb-8 pl-10 last:pb-0">
              <span className={`absolute top-1 -left-[23px] grid h-11 w-11 place-items-center rounded-full border-2 bg-panel ${marcado ? "border-oro2 shadow-[0_0_0_6px_rgb(220_196_143/0.18)]" : "border-oro"}`}>
                <I size={19} className="text-oro2" />
              </span>
              <article
                onClick={() => setHash(a.id)}
                className={`panel cursor-pointer p-5 transition-colors ${marcado ? "border-oro2" : "hover:border-oro"}`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[13px] text-oro2">{a.id} · PASO {i + 1}</span>
                  <span className="text-[14px] text-suave">{a.fecha}{!a.fechaExacta && " · fecha exacta no disponible"}</span>
                  <span className="ml-auto"><Etiqueta clase={c.clase}>{c.texto}</Etiqueta></span>
                </div>
                <h2 className="font-plex mt-2 flex items-center gap-2.5 text-[22px] font-medium">
                  {a.bandera && <Bandera pais={a.bandera} />}{a.titulo}
                </h2>
                <div className="mt-1 flex items-center gap-1.5 text-[14px] text-suave"><MapPin size={15} /> {a.lugar}</div>
                <p className="mt-3 max-w-4xl text-[15.5px] leading-relaxed text-[#dce3ea]">{a.descripcion}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.12em] text-suave">EVIDENCIAS:</span>
                  {a.evidencias.map((id) => (
                    <button key={id} onClick={(e) => { e.stopPropagation(); setEvAbierta(id); }} className="inline-flex items-center gap-1.5 rounded-full border border-linea2 px-3 py-1 text-[13px] hover:border-oro">
                      <FileText size={14} className="text-oro" /><span className="font-mono text-oro2">{id}</span>
                      <span className="text-suave">{evidenciaPorId(id)?.nombre}</span>
                    </button>
                  ))}
                  {props.length > 0 && (
                    <>
                      <span className="ml-3 text-[11px] font-semibold tracking-[0.12em] text-suave">ACREDITA:</span>
                      {props.map((p) => (
                        <Link key={p.id} href={`/matriz/#${p.id}`} onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 rounded-full border border-linea2 px-3 py-1 text-[13px] hover:border-oro">
                          <Scale size={13} className="text-oro" /><span className="font-mono text-oro2">{p.id}</span>
                        </Link>
                      ))}
                    </>
                  )}
                  <Link href={`/mapa/#${a.id}`} onClick={(e) => e.stopPropagation()} className="ml-auto inline-flex items-center gap-1.5 text-[13px] text-oro2 underline underline-offset-4">
                    Ver en el mapa →
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      {ev && <VisorEvidencia evidencia={ev} cambiar={setEvAbierta} cerrar={() => setEvAbierta(null)} />}
    </div>
  );
}
