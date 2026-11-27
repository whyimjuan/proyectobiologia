"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText, Mic } from "lucide-react";
import {
  ACONTECIMIENTOS, PROPOSICIONES, evidenciaPorId, solidez, testimonioPorId, type Solidez,
} from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { Chip, EncabezadoPagina, Etiqueta, SOLIDEZ } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

/** Matriz probatoria: cada hecho que la Fiscalía debe acreditar y las pruebas que lo sostienen. */
export function Matriz() {
  const [hash, setHash] = useHash();
  const [filtro, setFiltro] = useState<Solidez | "todas">("todas");
  const [evAbierta, setEvAbierta] = useState<string | null>(null);

  useEffect(() => {
    if (hash.startsWith("P-")) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [hash]);

  const filas = PROPOSICIONES.map((p) => ({ p, s: solidez(p) }));
  const visibles = filas.filter((f) => filtro === "todas" || f.s.estado === filtro);
  const totalPruebas = filas.reduce((n, f) => n + f.s.total, 0);
  const registradas = filas.reduce((n, f) => n + f.s.registradas, 0);
  const pct = totalPruebas ? Math.round((registradas / totalPruebas) * 100) : 0;
  const ev = evAbierta ? evidenciaPorId(evAbierta) : null;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="ANÁLISIS · FISCALÍA" titulo="Matriz probatoria" subtitulo="Cada cargo contra Jonathan Ming y las pruebas que lo sostienen.">
        <div className="flex gap-6 text-right">
          <div><div className="font-serif text-[34px] leading-none text-oro2">{PROPOSICIONES.length}</div><div className="text-[12px] tracking-[0.1em] text-suave">CARGOS</div></div>
          <div><div className="font-serif text-[34px] leading-none text-oro2">{totalPruebas}</div><div className="text-[12px] tracking-[0.1em] text-suave">VÍNCULOS</div></div>
          <div><div className="font-serif text-[34px] leading-none text-oro2">{pct}%</div><div className="text-[12px] tracking-[0.1em] text-suave">REGISTRADO</div></div>
        </div>
      </EncabezadoPagina>

      <div className="flex flex-wrap items-center gap-2">
        <Chip activo={filtro === "todas"} onClick={() => setFiltro("todas")}>Todas ({filas.length})</Chip>
        {(Object.keys(SOLIDEZ) as Solidez[]).map((s) => (
          <Chip key={s} activo={filtro === s} onClick={() => setFiltro(s)}>
            {SOLIDEZ[s].texto.charAt(0) + SOLIDEZ[s].texto.slice(1).toLowerCase()} ({filas.filter((f) => f.s.estado === s).length})
          </Chip>
        ))}
        <span className="ml-auto text-[13px] text-suave">La solidez se calcula con las pruebas ya registradas en el expediente.</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-separate border-spacing-y-2 text-left text-[14px]">
          <thead>
            <tr className="text-[11.5px] tracking-[0.1em] text-suave">
              <th className="px-4 font-semibold">CARGO Y CÓMO SE PRUEBA</th>
              <th className="font-semibold">ACONTEC.</th>
              <th className="font-semibold">EVIDENCIAS</th>
              <th className="font-semibold">TESTIMONIOS</th>
              <th className="w-[170px] pr-4 font-semibold">SOLIDEZ</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map(({ p, s }) => {
              const sol = SOLIDEZ[s.estado];
              const marcado = hash === p.id;
              return (
                <tr key={p.id} id={p.id} onClick={() => setHash(p.id)} className={`cursor-pointer align-top ${marcado ? "[&>td]:border-oro2 [&>td]:bg-[rgb(182_154_101/0.1)]" : "[&>td]:bg-panel"}`}>
                  <td className="rounded-l-lg border-y border-l border-linea px-4 py-4">
                    <div className="font-mono text-[12.5px] text-oro2">{p.id} · {p.fundamento.toUpperCase()}</div>
                    <div className="font-plex mt-1 text-[18px] font-medium">{p.cargo}</div>
                    <div className="mt-1 max-w-xl text-[14.5px] leading-snug text-[#dce3ea]">{p.hecho}</div>
                  </td>
                  <td className="border-y border-linea py-4 pr-3">
                    <div className="flex flex-wrap gap-1">
                      {p.acontecimientos.map((id) => (
                        <Link key={id} href={`/cronologia/#${id}`} onClick={(e) => e.stopPropagation()} title={ACONTECIMIENTOS.find((a) => a.id === id)?.titulo} className="font-mono rounded border border-linea2 px-1.5 py-0.5 text-[12px] hover:border-oro">{id}</Link>
                      ))}
                    </div>
                  </td>
                  <td className="border-y border-linea py-4 pr-3">
                    <div className="grid gap-1">
                      {p.evidencias.map((id) => {
                        const e = evidenciaPorId(id);
                        return (
                          <button key={id} onClick={(x) => { x.stopPropagation(); setEvAbierta(id); }} className={`flex items-center gap-1.5 text-left text-[13px] hover:text-oro2 ${e?.pendiente ? "text-suave" : ""}`}>
                            <FileText size={14} className="text-oro" /><span className="font-mono">{id}</span>
                            <span className="truncate">{e?.pendiente ? "· por registrar" : `· ${e?.nombre}`}</span>
                          </button>
                        );
                      })}
                      {p.evidencias.length === 0 && <span className="text-[13px] text-suave">—</span>}
                    </div>
                  </td>
                  <td className="border-y border-linea py-4 pr-3">
                    <div className="grid gap-1">
                      {p.testimonios.map((id) => (
                        <Link key={id} href={`/testimonios/#${id}`} onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 text-[13px] hover:text-oro2">
                          <Mic size={14} className="text-oro" /><span className="font-mono">{id}</span> · {testimonioPorId(id)?.testigo}
                        </Link>
                      ))}
                      {p.testimonios.length === 0 && <span className="text-[13px] text-suave">Por vincular</span>}
                    </div>
                  </td>
                  <td className="rounded-r-lg border-y border-r border-linea py-4 pr-4">
                    <Etiqueta clase={sol.clase}>{sol.texto}</Etiqueta>
                    <div className="mt-2 h-1.5 overflow-hidden rounded bg-white/10">
                      <div className={`h-full ${sol.barra}`} style={{ width: `${s.total ? (s.registradas / s.total) * 100 : 0}%` }} />
                    </div>
                    <div className="mt-1 text-[12px] text-suave">{s.registradas}/{s.total} pruebas registradas</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {ev && <VisorEvidencia evidencia={ev} cambiar={setEvAbierta} cerrar={() => setEvAbierta(null)} />}
    </div>
  );
}
