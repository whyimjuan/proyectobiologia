"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mic, Quote, Clock, FileText, Eye } from "lucide-react";
import { ACONTECIMIENTOS, PROPOSICIONES, TESTIMONIOS, evidenciaPorId, sujetoPorId, testimonioPorId } from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { BOTON, EncabezadoPagina, Etiqueta } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

export function Testimonios() {
  const [hash, setHash] = useHash();
  const [evAbierta, setEvAbierta] = useState<string | null>(null);
  const sel = testimonioPorId(hash) ?? TESTIMONIOS[0];

  useEffect(() => {
    if (hash.startsWith("T-")) document.getElementById(`t-${hash}`)?.scrollIntoView({ block: "nearest" });
  }, [hash]);

  const props = PROPOSICIONES.filter((p) => p.testimonios.includes(sel.id));
  const sujeto = sel.sujeto ? sujetoPorId(sel.sujeto) : null;
  const ev = evAbierta ? evidenciaPorId(evAbierta) : null;
  const declaracion = sel.archivo ? EVIDENCIAS_POR_ARCHIVO(sel.archivo) : null;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EVIDENCIAS · DECLARACIONES" titulo="Testimonios" subtitulo="Las dos testigos de la Fiscalía: las dos vivieron los hechos.">
        <div className="text-right"><div className="font-serif text-[34px] leading-none text-oro2">{TESTIMONIOS.length}</div><div className="text-[12px] tracking-[0.1em] text-suave">TESTIGOS</div></div>
      </EncabezadoPagina>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <nav className="seccion grid content-start gap-1.5 pt-3" aria-label="Testimonios">
          {TESTIMONIOS.map((t, i) => (
            <button key={t.id} id={`t-${t.id}`} onClick={() => setHash(t.id)} className={`flex items-center gap-3 rounded-md border px-3 py-3 text-left ${t.id === sel.id ? "border-oro bg-[rgb(182_154_101/0.12)]" : "border-linea2 hover:border-linea"}`}>
              <Mic size={18} className="shrink-0 text-oro" />
              <span className="min-w-0 flex-1">
                <span className="font-mono block text-[12px] text-oro2">{t.id} · {i === 0 ? "DECLARA PRIMERO" : "DECLARA AL FINAL"}</span>
                <span className="block text-[14px] leading-snug">{t.testigo}</span>
              </span>
            </button>
          ))}
          <p className="mt-2 text-[12.5px] leading-relaxed text-suave">
            Orden: primero la inspectora (intento de soborno y amenaza) y al final la contadora (el pago del certificado
            falso). Así el jurado ve el delito completo.
          </p>
        </nav>

        <section className="panel aparecer p-6" key={sel.id}>
          <div className="flex flex-wrap items-start gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[13px] text-oro2">{sel.id} · {sel.calidad.toUpperCase()}</div>
              <h2 className="font-serif text-[32px] leading-tight">{sel.testigo}</h2>
              {sujeto && <Link href={`/sujetos/#${sujeto.id}`} className="text-[14px] text-suave underline underline-offset-4">Ver ficha del sujeto</Link>}
            </div>
            {declaracion && (
              <button className={`${BOTON} ml-auto`} onClick={() => setEvAbierta(declaracion)}><Eye size={16} /> Ver su denuncia ({declaracion})</button>
            )}
          </div>

          <div className="relative mt-5 pl-8">
            <Quote size={22} className="absolute top-0 left-0 text-oro" />
            <p className="font-serif text-[22px] leading-relaxed text-[#e6ebf0] italic">{sel.resumen}</p>
          </div>

          <div className="mt-6 grid gap-6 2xl:grid-cols-[1.2fr_1fr]">
            <div>
              <h3 className="titulo-seccion border-t border-oro pt-3">Lo que declara</h3>
              <ul className="mt-3 grid gap-2.5">
                {(sel.puntos ?? []).map((p) => <li key={p} className="border-l-2 border-oro pl-3 text-[15px] leading-relaxed text-[#dce3ea]">{p}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="titulo-seccion border-t border-oro pt-3">Pruebas que reconoce</h3>
              <div className="mt-3 grid gap-1.5">
                {(sel.pruebas ?? []).map((id) => {
                  const e = evidenciaPorId(id);
                  return (
                    <button key={id} onClick={() => setEvAbierta(id)} className="flex items-center gap-2 rounded-md border border-linea2 px-3 py-2 text-left text-[13.5px] hover:border-oro">
                      <FileText size={15} className="shrink-0 text-oro" /><span className="font-mono text-oro2">{id}</span>
                      <span className="truncate">{e?.nombre}</span>
                    </button>
                  );
                })}
              </div>

              <h3 className="titulo-seccion mt-6 border-t border-oro pt-3">Cargos que ayuda a probar</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {props.map((p) => <Link key={p.id} href={`/matriz/#${p.id}`} className="rounded-full border border-linea2 px-3 py-1 text-[13px] hover:border-oro"><span className="font-mono text-oro2">{p.id}</span> {p.cargo}</Link>)}
              </div>

              <h3 className="titulo-seccion mt-6 flex items-center gap-2 border-t border-oro pt-3"><Clock size={15} /> Hechos que vivió</h3>
              <div className="mt-2 grid gap-1">
                {sel.acontecimientos.map((id) => {
                  const a = ACONTECIMIENTOS.find((x) => x.id === id);
                  return (
                    <Link key={id} href={`/cronologia/#${id}`} className="flex gap-2 rounded-md px-2 py-1 text-[13.5px] hover:bg-white/5">
                      <span className="w-[86px] shrink-0 text-suave">{a?.fecha}</span><span>{a?.titulo}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="mt-6"><Etiqueta clase="border-linea2 bg-white/[0.04] text-suave">SIN ACUERDO CON LA FISCALÍA</Etiqueta></div>
        </section>
      </div>

      {ev && <VisorEvidencia evidencia={ev} cambiar={setEvAbierta} cerrar={() => setEvAbierta(null)} />}
    </div>
  );
}

/** Id de la evidencia que corresponde a un archivo (p. ej. la denuncia P-19). */
function EVIDENCIAS_POR_ARCHIVO(ruta: string) {
  const m = ruta.match(/\/evidencias\/([^/.]+)\.pdf$/);
  return m && evidenciaPorId(m[1]) ? m[1] : null;
}
