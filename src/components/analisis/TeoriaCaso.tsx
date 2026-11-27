import Link from "next/link";
import { ShieldAlert, Gavel, BookOpen, ListChecks, MessageSquareWarning, Quote } from "lucide-react";
import { ACONTECIMIENTOS_CLAVE, CASO, DATOS_CLAVE, OBJECIONES, PROPOSICIONES } from "@/data/caso";
import { EncabezadoPagina } from "@/components/ui";

const SECCIONES = [
  { id: "factica", t: "Los hechos", i: BookOpen },
  { id: "juridica", t: "Cargos", i: Gavel },
  { id: "probatoria", t: "Pruebas", i: ListChecks },
  { id: "objeciones", t: "Respuestas a la defensa", i: MessageSquareWarning },
  { id: "peticion", t: "Petición", i: ShieldAlert },
];

export function TeoriaCaso() {
  return (
    <div className="grid gap-8 pb-4">
      <EncabezadoPagina etiqueta={`ANÁLISIS · ${CASO.causa.toUpperCase()}`} titulo="Teoría del caso" subtitulo={CASO.partes} />

      <blockquote className="panel relative px-10 py-8">
        <Quote size={34} className="absolute top-6 left-4 text-oro" />
        <p className="font-serif text-[clamp(24px,2.2vw,34px)] leading-snug text-[#f6f2e9] italic">{CASO.teoria}</p>
      </blockquote>

      <nav className="flex flex-wrap gap-2" aria-label="Apartados">
        {SECCIONES.map(({ id, t, i: I }) => (
          <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 rounded-full border border-linea2 px-3.5 py-1.5 text-[13px] text-suave hover:border-oro hover:text-oro2"><I size={15} /> {t}</a>
        ))}
      </nav>

      <section id="factica" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">1 · Los hechos</h2>
        <p className="max-w-5xl text-[17px] leading-relaxed text-[#e6ebf0]">{CASO.resumen}</p>
        <ol className="mt-5 grid gap-2 md:grid-cols-4 2xl:grid-cols-7">
          {ACONTECIMIENTOS_CLAVE.map((a, i) => (
            <li key={a.id}>
              <Link href={`/cronologia/#${a.id}`} className="block h-full rounded-lg border border-linea2 p-3 hover:border-oro">
                <span className="font-mono text-[12px] text-oro2">{i + 1} · {a.fecha}</span>
                <span className="mt-1 block text-[14px] leading-snug">{a.titulo}</span>
              </Link>
            </li>
          ))}
        </ol>
        <dl className="mt-6 grid gap-x-8 md:grid-cols-2">
          {DATOS_CLAVE.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[180px_1fr] gap-3 border-b border-linea2 py-2 text-[14px]">
              <dt className="text-suave">{k}</dt><dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="juridica" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">2 · Cargos</h2>
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {PROPOSICIONES.map((p) => (
            <Link key={p.id} href={`/matriz/#${p.id}`} className="panel block p-5 hover:border-oro">
              <div className="font-mono text-[12px] text-oro2">{p.id} · {p.fundamento.toUpperCase()}</div>
              <div className="font-plex mt-1 text-[18px] font-medium">{p.cargo}</div>
              <p className="mt-2 text-[14px] leading-relaxed text-[#dce3ea]">{p.hecho}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="probatoria" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion flex items-center py-3">
          3 · Pruebas
          <Link href="/matriz/" className="font-sans ml-auto text-[13px] tracking-normal normal-case text-oro2 underline underline-offset-4">Abrir matriz probatoria →</Link>
        </h2>
        <p className="max-w-4xl text-[15px] leading-relaxed text-[#dce3ea]">
          Dos testigos que vivieron los hechos: la <Link href="/testimonios/#T-01" className="text-oro2 underline underline-offset-2">inspectora Silvana Madrigal</Link>{" "}
          (intento de soborno y amenaza) y la <Link href="/testimonios/#T-02" className="text-oro2 underline underline-offset-2">contadora Alejandra Ríos</Link>{" "}
          (el pago del certificado falso). Las demás pruebas se presentan como prueba documental.
        </p>
        <div className="mt-4 grid gap-2">
          {PROPOSICIONES.map((p) => (
            <Link key={p.id} href={`/matriz/#${p.id}`} className="grid grid-cols-[60px_1fr_auto] items-center gap-4 rounded-lg border border-linea2 px-4 py-3 hover:border-oro">
              <span className="font-mono text-oro2">{p.id}</span>
              <span className="text-[15px]">{p.cargo}</span>
              <span className="font-mono text-[12.5px] text-suave">{[...p.evidencias, ...p.testimonios].join(" · ")}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="objeciones" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">4 · Respuestas a la defensa</h2>
        <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          {OBJECIONES.map((o) => (
            <div key={o.defensa} className="panel p-5">
              <div className="text-[12px] font-semibold tracking-[0.12em] text-[#e3a597]">LA DEFENSA DIRÁ</div>
              <p className="mt-1 text-[15px] italic">“{o.defensa}”</p>
              <div className="mt-4 text-[12px] font-semibold tracking-[0.12em] text-oro2">NOSOTROS RESPONDEMOS</div>
              <p className="mt-1 text-[14.5px] leading-relaxed text-[#dce3ea]">{o.respuesta}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {o.pruebas.map((h) => <Link key={h} href={`/evidencias/#${h}`} className="font-mono rounded border border-linea2 px-2 py-0.5 text-[12px] text-oro2 hover:border-oro">{h}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="peticion" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">5 · Petición</h2>
        <p className="font-serif max-w-4xl text-[22px] leading-relaxed">
          La Fiscalía solicita al jurado que declare a {CASO.acusado} responsable de cohecho y amenazas como autor directo, y de
          falsificación, uso de documento falso y contrabando como autor mediato: nunca tocó el agave, pero cada paso lo
          ordenó y lo pagó él.
        </p>
        <p className="mt-3 text-[13px] text-suave">Material ficticio — simulación académica.</p>
      </section>
    </div>
  );
}
