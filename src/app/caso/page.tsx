import Link from "next/link";
import { ACONTECIMIENTOS, CASO, EVIDENCIAS, TOTAL_TESTIMONIOS } from "@/data/caso";
import { Bandera } from "@/components/Bandera";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";

export const metadata = { title: "Información del caso · AGAVE CASE SYSTEM" };

export default function Page() {
  const filas: [string, React.ReactNode][] = [
    ["Expediente", <span key="e" className="font-mono text-oro2">{CASO.expediente}</span>],
    ["Institución", `${CASO.institucion} · ${CASO.fiscalia}`],
    ["Acusado", `${CASO.acusado} (nacionalidad china)`],
    ["Fecha de apertura", CASO.apertura],
    ["Estado", <span key="s" className="text-oro2">{CASO.estado}</span>],
    ["Material", CASO.material],
    ["Países relacionados", <span key="p" className="flex items-center gap-3">{CASO.paises.map((p) => <span key={p.codigo} className="flex items-center gap-1.5"><Bandera pais={p.codigo} />{p.nombre}</span>)}</span>],
    ["Evidencias / testimonios", `${EVIDENCIAS.length} evidencias · ${TOTAL_TESTIMONIOS} testimonios`],
  ];
  return (
    <div className="grid gap-8 pb-4">
      <header>
        <span className="font-mono text-[13px] tracking-[0.08em] text-oro2">EXPEDIENTE {CASO.expediente}</span>
        <h1 className="font-serif mt-1 text-[50px] leading-tight font-medium">{CASO.nombre}</h1>
        <p className="font-serif text-[22px] text-[#dfe6ec] italic">{CASO.subtitulo}</p>
      </header>

      <div className="grid gap-8 xl:grid-cols-[1.1fr_1fr]">
        <section className="seccion">
          <h2 className="titulo-seccion py-3">Resumen del expediente</h2>
          <p className="text-[16px] leading-relaxed text-[#dce3ea]">{CASO.resumen}</p>
          <p className="mt-3 text-[16px] leading-relaxed text-[#dce3ea]">
            El material se adquirió el 5 de agosto en Arandas, Jalisco, se trasladó por tierra al puerto de Manzanillo y se
            embarcó por vía marítima hacia China, donde fue detectado en una inspección aduanera tras ser marcado como
            sospechoso. Jonathan no estuvo presente en la firma del contrato ni en el despacho aduanal; fue detenido
            posteriormente en Alemania, en septiembre.
          </p>
          <p className="mt-4 text-[13px] text-suave">Las afirmaciones de este expediente son materia de prueba ante el jurado.</p>
        </section>
        <section className="seccion">
          <h2 className="titulo-seccion py-3">Datos generales</h2>
          <dl>
            {filas.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[190px_1fr] gap-4 border-b border-linea2 py-2.5 text-[15px]">
                <dt className="text-suave">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="seccion">
        <h2 className="titulo-seccion flex items-center py-3">
          Acontecimientos
          <Link href="/cronologia/" className="font-sans ml-auto text-[13px] tracking-normal normal-case text-oro2 underline underline-offset-4">Ver cronología →</Link>
        </h2>
        <table className="w-full text-left text-[14.5px]">
          <thead>
            <tr className="text-[11.5px] tracking-[0.1em] text-suave">
              <th className="py-2 font-semibold">FECHA</th><th className="font-semibold">ACONTECIMIENTO</th><th className="font-semibold">LUGAR</th><th className="font-semibold">EVIDENCIAS</th><th className="font-semibold">ESTADO</th>
            </tr>
          </thead>
          <tbody>
            {ACONTECIMIENTOS.map((a) => {
              const c = ETIQUETA_CORROBORACION[a.corroboracion];
              return (
                <tr key={a.id} className="border-t border-linea2">
                  <td className="py-3 pr-4 whitespace-nowrap text-suave">{a.fecha}</td>
                  <td className="pr-4 font-medium">{a.titulo}</td>
                  <td className="pr-4 text-suave">{a.lugar}</td>
                  <td className="font-mono pr-4 text-[13px] text-oro2">{a.evidencias.join(", ")}</td>
                  <td><span className={`inline-block rounded border px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] ${c.clase}`}>{c.texto}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
