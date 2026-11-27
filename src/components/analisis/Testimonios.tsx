"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Mic, Quote, Clock } from "lucide-react";
import { ACONTECIMIENTOS, PROPOSICIONES, TESTIMONIOS, sujetoPorId, testimonioPorId } from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { EncabezadoPagina, Etiqueta } from "@/components/ui";
import { VisorArchivo } from "@/components/visor/VisorArchivo";

export function Testimonios() {
  const [hash, setHash] = useHash();
  const sel = testimonioPorId(hash) ?? TESTIMONIOS[0];

  useEffect(() => {
    if (hash.startsWith("T-")) document.getElementById(`t-${hash}`)?.scrollIntoView({ block: "nearest" });
  }, [hash]);

  const registrados = TESTIMONIOS.filter((t) => !t.pendiente).length;
  const props = PROPOSICIONES.filter((p) => p.testimonios.includes(sel.id));
  const sujeto = sel.sujeto ? sujetoPorId(sel.sujeto) : null;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EVIDENCIAS · DECLARACIONES" titulo="Testimonios" subtitulo="Declaraciones de testigos ofrecidas por la Fiscalía.">
        <div className="text-right"><div className="font-serif text-[34px] leading-none text-oro2">{registrados}/{TESTIMONIOS.length}</div><div className="text-[12px] tracking-[0.1em] text-suave">REGISTRADOS</div></div>
      </EncabezadoPagina>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <nav className="seccion grid content-start gap-1.5 pt-3" aria-label="Testimonios">
          {TESTIMONIOS.map((t) => (
            <button key={t.id} id={`t-${t.id}`} onClick={() => setHash(t.id)} className={`flex items-center gap-3 rounded-md border px-3 py-3 text-left ${t.id === sel.id ? "border-oro bg-[rgb(182_154_101/0.12)]" : "border-linea2 hover:border-linea"}`}>
              <Mic size={18} className="text-oro" />
              <span className="min-w-0 flex-1">
                <span className="font-mono block text-[12px] text-oro2">{t.id}</span>
                <span className="block truncate text-[14px]">{t.testigo}</span>
              </span>
              {t.pendiente && <span className="h-2 w-2 rounded-full bg-oro" title="Por registrar" />}
            </button>
          ))}
        </nav>

        <section className="panel aparecer p-6" key={sel.id}>
          <div className="flex flex-wrap items-start gap-3">
            <div>
              <div className="font-mono text-[13px] text-oro2">{sel.id} · {sel.calidad.toUpperCase()}</div>
              <h2 className="font-serif text-[32px] leading-tight">{sel.testigo}</h2>
              {sujeto && <Link href={`/sujetos/#${sujeto.id}`} className="text-[14px] text-suave underline underline-offset-4">{sujeto.nombre} · {sujeto.rol}</Link>}
            </div>
            {sel.pendiente && <span className="ml-auto"><Etiqueta clase="border-dashed border-oro bg-[rgb(182_154_101/0.1)] text-oro2">POR REGISTRAR</Etiqueta></span>}
          </div>

          <div className="mt-5 grid gap-6 2xl:grid-cols-[1fr_1fr]">
            <div>
              <h3 className="titulo-seccion border-t border-oro pt-3">Síntesis de la declaración</h3>
              <div className="relative mt-3 pl-8">
                <Quote size={22} className="absolute top-0 left-0 text-oro" />
                <p className="font-serif text-[20px] leading-relaxed text-[#e6ebf0] italic">
                  {sel.resumen || "La síntesis de este testimonio se mostrará aquí en cuanto se registre."}
                </p>
              </div>
              {sel.puntos && sel.puntos.length > 0 && (
                <ul className="mt-4 grid gap-2">
                  {sel.puntos.map((p) => <li key={p} className="border-l-2 border-oro pl-3 text-[14.5px] text-[#dce3ea]">{p}</li>)}
                </ul>
              )}

              <h3 className="titulo-seccion mt-6 flex items-center gap-2 border-t border-oro pt-3"><Clock size={15} /> Acontecimientos que refiere</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {sel.acontecimientos.length === 0 && <span className="text-[13px] text-suave">Por vincular.</span>}
                {sel.acontecimientos.map((id) => {
                  const a = ACONTECIMIENTOS.find((x) => x.id === id);
                  return <Link key={id} href={`/cronologia/#${id}`} className="rounded-full border border-linea2 px-3 py-1 text-[13px] hover:border-oro"><span className="font-mono text-oro2">{id}</span> {a?.titulo}</Link>;
                })}
              </div>

              <h3 className="titulo-seccion mt-6 border-t border-oro pt-3">Hechos que acredita</h3>
              <div className="mt-2 grid gap-1.5">
                {props.length === 0 && <span className="text-[13px] text-suave">Por vincular a la matriz probatoria.</span>}
                {props.map((p) => <Link key={p.id} href={`/matriz/#${p.id}`} className="rounded-md border border-linea2 px-3 py-2 text-[13px] hover:border-oro"><span className="font-mono text-oro2">{p.id}</span> · {p.hecho}</Link>)}
              </div>
            </div>
            <div className="h-[440px]">
              <VisorArchivo key={sel.id} archivos={sel.archivo ? [sel.archivo] : []} titulo={`${sel.id} · ${sel.testigo}`} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
