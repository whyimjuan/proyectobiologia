"use client";

import { useEffect } from "react";
import { CheckCircle2, Circle, ShieldCheck, Eye } from "lucide-react";
import { CATEGORIAS, ETAPAS_CUSTODIA, EVIDENCIAS } from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { BOTON, EncabezadoPagina, Etiqueta } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

/** Cadena de custodia: las 6 etapas estándar por evidencia, con los registros capturados. */
export function Custodia() {
  const [hash, setHash] = useHash();
  const [sel, abrir] = (() => {
    const [id, modo] = hash.split(":");
    const ev = EVIDENCIAS.find((e) => e.id === id) ?? EVIDENCIAS[0];
    return [ev, modo === "ver"] as const;
  })();

  useEffect(() => {
    document.getElementById(`c-${sel.id}`)?.scrollIntoView({ block: "nearest" });
  }, [sel.id]);

  const registros = sel.custodia ?? [];
  const completas = ETAPAS_CUSTODIA.filter((et) => registros.some((r) => r.etapa === et.id)).length;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EVIDENCIAS · CONTROL" titulo="Cadena de custodia" subtitulo="Trazabilidad de cada indicio desde su obtención hasta su resguardo." />

      <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
        <nav className="seccion pt-3" aria-label="Evidencias">
          <div className="grid gap-1.5">
            {EVIDENCIAS.map((e) => {
              const n = ETAPAS_CUSTODIA.filter((et) => (e.custodia ?? []).some((r) => r.etapa === et.id)).length;
              const activo = e.id === sel.id;
              return (
                <button key={e.id} id={`c-${e.id}`} onClick={() => setHash(e.id)} className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-left ${activo ? "border-oro bg-[rgb(182_154_101/0.12)]" : "border-linea2 hover:border-linea"}`}>
                  <span className="font-mono text-[13px] text-oro2">{e.id}</span>
                  <span className="min-w-0 flex-1 truncate text-[13.5px]">{e.nombre}</span>
                  <span className="font-mono text-[12px] text-suave">{n}/{ETAPAS_CUSTODIA.length}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <section className="panel p-6">
          <div className="flex flex-wrap items-start gap-4">
            <ShieldCheck size={34} strokeWidth={1.3} className="text-oro" />
            <div className="min-w-0">
              <div className="font-mono text-[13px] text-oro2">{sel.id} · {CATEGORIAS.find((c) => c.id === sel.categoria)?.nombre}</div>
              <h2 className="font-serif text-[30px] leading-tight">{sel.nombre}</h2>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <Etiqueta clase={completas === ETAPAS_CUSTODIA.length ? "border-[rgb(111_176_140/0.5)] bg-[rgb(111_176_140/0.14)] text-[#9fd4b6]" : "border-dashed border-oro bg-[rgb(182_154_101/0.1)] text-oro2"}>
                {completas}/{ETAPAS_CUSTODIA.length} ETAPAS REGISTRADAS
              </Etiqueta>
              <button className={BOTON} onClick={() => setHash(`${sel.id}:ver`)}><Eye size={16} /> Ver evidencia</button>
            </div>
          </div>

          <ol className="relative mt-8 ml-3 border-l border-linea">
            {ETAPAS_CUSTODIA.map((et, i) => {
              const r = registros.find((x) => x.etapa === et.id);
              return (
                <li key={et.id} className="relative pb-7 pl-8 last:pb-0">
                  <span className="absolute top-0 -left-[13px] grid h-[26px] w-[26px] place-items-center rounded-full bg-panel">
                    {r ? <CheckCircle2 size={22} className="text-ok" /> : <Circle size={20} className="text-acero" />}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono text-[12px] text-suave">ETAPA {i + 1}</span>
                    <span className="font-plex text-[17px] font-medium">{et.nombre}</span>
                    {r && <span className="text-[13px] text-oro2">{r.fecha}</span>}
                  </div>
                  {r ? (
                    <div className="mt-1.5 grid gap-0.5 text-[14px] text-[#dce3ea]">
                      <span><span className="text-suave">Responsable:</span> {r.responsable}</span>
                      {r.lugar && <span><span className="text-suave">Lugar:</span> {r.lugar}</span>}
                      {r.nota && <span className="text-suave">{r.nota}</span>}
                    </div>
                  ) : (
                    <div className="mt-1 text-[13.5px] text-suave">Registro pendiente de captura.</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {abrir && <VisorEvidencia evidencia={sel} cambiar={(id) => setHash(`${id}:ver`)} cerrar={() => setHash(sel.id)} />}
    </div>
  );
}
