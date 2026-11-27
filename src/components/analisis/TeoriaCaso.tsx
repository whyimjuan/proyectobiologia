import Link from "next/link";
import { ShieldAlert, Gavel, BookOpen, ListChecks, MessageSquareWarning } from "lucide-react";
import { ACONTECIMIENTOS, CASO, PROPOSICIONES } from "@/data/caso";
import { EncabezadoPagina } from "@/components/ui";

/** Objeciones previsibles de la defensa y cómo responde la Fiscalía. */
const OBJECIONES = [
  {
    defensa: "Jonathan no estuvo presente en la firma del contrato.",
    fiscalia: "La compra se hizo por cuenta de su empresa, de la que es propietario y representante; la ausencia física no excluye que haya dirigido la operación.",
    hechos: ["P-02", "P-06"],
  },
  {
    defensa: "Jonathan no participó en el despacho aduanal en Manzanillo.",
    fiscalia: "El despacho fue realizado por terceros contratados para el envío; la Fiscalía busca demostrar que la operación respondía a sus instrucciones.",
    hechos: ["P-04", "P-06"],
  },
  {
    defensa: "Fue un primer intento y el cargamento nunca llegó a su destino final.",
    fiscalia: "El envío se ejecutó por completo desde Arandas hasta China; fue detectado por la autoridad aduanera, no abandonado.",
    hechos: ["P-03", "P-04", "P-05"],
  },
];

const SECCIONES = [
  { id: "factica", t: "Proposición fáctica", i: BookOpen },
  { id: "juridica", t: "Proposición jurídica", i: Gavel },
  { id: "probatoria", t: "Proposición probatoria", i: ListChecks },
  { id: "objeciones", t: "Objeciones previsibles", i: MessageSquareWarning },
  { id: "peticion", t: "Petición", i: ShieldAlert },
];

export function TeoriaCaso() {
  return (
    <div className="grid gap-8 pb-4">
      <EncabezadoPagina etiqueta="ANÁLISIS · FISCALÍA" titulo="Teoría del caso" subtitulo="La versión de los hechos que la Fiscalía sostendrá ante el jurado." />

      <nav className="flex flex-wrap gap-2" aria-label="Apartados">
        {SECCIONES.map(({ id, t, i: I }) => (
          <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 rounded-full border border-linea2 px-3.5 py-1.5 text-[13px] text-suave hover:border-oro hover:text-oro2"><I size={15} /> {t}</a>
        ))}
      </nav>

      <section id="factica" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">1 · Proposición fáctica</h2>
        <p className="font-serif max-w-5xl text-[24px] leading-relaxed text-[#eef1f4]">
          {CASO.acusado}, propietario y representante de una empresa de importación y exportación valuada en 2 mil millones
          de dólares, organizó la compra de {CASO.material} en Arandas, Jalisco, y su envío por tierra a Manzanillo y por mar
          a China, con el presunto propósito de producir tequila fuera de México. Para ello se valió de terceros: no firmó el
          contrato ni acudió al despacho aduanal. El cargamento fue detectado en una inspección aduanera en China y {CASO.acusado} fue
          detenido en Alemania en septiembre.
        </p>
        <ol className="mt-5 grid gap-2 md:grid-cols-5">
          {ACONTECIMIENTOS.map((a, i) => (
            <li key={a.id}>
              <Link href={`/cronologia/#${a.id}`} className="block h-full rounded-lg border border-linea2 p-3 hover:border-oro">
                <span className="font-mono text-[12px] text-oro2">{i + 1} · {a.fecha}</span>
                <span className="mt-1 block text-[14px] leading-snug">{a.titulo}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="juridica" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">2 · Proposición jurídica</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel p-5">
            <div className="text-[12px] font-semibold tracking-[0.12em] text-suave">BIEN JURÍDICO</div>
            <p className="mt-2 text-[15.5px] leading-relaxed">
              La protección del agave azul como recurso de origen mexicano y de la Denominación de Origen «Tequila», que reserva
              su producción al territorio protegido.
            </p>
          </div>
          <div className="panel p-5">
            <div className="text-[12px] font-semibold tracking-[0.12em] text-suave">CONDUCTA ATRIBUIDA</div>
            <p className="mt-2 text-[15.5px] leading-relaxed">
              Dirigir la adquisición y exportación de material vegetal de agave sin autorización, para su aprovechamiento fuera
              de México.
            </p>
          </div>
        </div>
        <p className="mt-3 text-[13px] text-suave">Los artículos aplicables los precisa el equipo de la Fiscalía para la audiencia.</p>
      </section>

      <section id="probatoria" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion flex items-center py-3">
          3 · Proposición probatoria
          <Link href="/matriz/" className="font-sans ml-auto text-[13px] tracking-normal normal-case text-oro2 underline underline-offset-4">Abrir matriz probatoria →</Link>
        </h2>
        <div className="grid gap-2">
          {PROPOSICIONES.map((p) => (
            <Link key={p.id} href={`/matriz/#${p.id}`} className="grid grid-cols-[70px_1fr_auto] items-center gap-4 rounded-lg border border-linea2 px-4 py-3 hover:border-oro">
              <span className="font-mono text-oro2">{p.id}</span>
              <span className="text-[15px]">{p.hecho}</span>
              <span className="font-mono text-[12.5px] text-suave">{[...p.evidencias, ...p.testimonios].join(" · ") || "—"}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="objeciones" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">4 · Objeciones previsibles de la defensa</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {OBJECIONES.map((o) => (
            <div key={o.defensa} className="panel p-5">
              <div className="text-[12px] font-semibold tracking-[0.12em] text-[#e3a597]">DEFENSA</div>
              <p className="mt-1 text-[15px] italic">“{o.defensa}”</p>
              <div className="mt-4 text-[12px] font-semibold tracking-[0.12em] text-oro2">RESPUESTA DE LA FISCALÍA</div>
              <p className="mt-1 text-[14.5px] leading-relaxed text-[#dce3ea]">{o.fiscalia}</p>
              <div className="mt-3 flex gap-1.5">
                {o.hechos.map((h) => <Link key={h} href={`/matriz/#${h}`} className="font-mono rounded border border-linea2 px-2 py-0.5 text-[12px] text-oro2 hover:border-oro">{h}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="peticion" className="seccion scroll-mt-24">
        <h2 className="titulo-seccion py-3">5 · Petición</h2>
        <p className="font-serif max-w-4xl text-[22px] leading-relaxed">
          La Fiscalía solicitará al jurado que, con base en las pruebas desahogadas, declare a {CASO.acusado} responsable de la
          operación de envío ilícito de agave azul.
        </p>
        <p className="mt-3 text-[13px] text-suave">Material ficticio — simulación académica. Las afirmaciones son materia de prueba.</p>
      </section>
    </div>
  );
}
