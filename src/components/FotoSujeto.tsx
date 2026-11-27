/* eslint-disable @next/next/no-img-element */
import type { Sujeto } from "@/data/caso";
import { ICONO_SUJETO } from "@/components/analisis/Sujetos";

/** Círculo con la foto del sujeto o, si no tiene, el ícono de su tipo. */
export function FotoSujeto({ sujeto, tam, icono, className = "" }: { sujeto: Sujeto; tam: number; icono: number; className?: string }) {
  const I = ICONO_SUJETO[sujeto.tipo];
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full border ${className}`} style={{ width: tam, height: tam }}>
      {sujeto.foto ? (
        <img src={sujeto.foto} alt={`Fotografía de ${sujeto.nombre}`} className="h-full w-full object-cover object-[50%_28%]" />
      ) : (
        <I size={icono} strokeWidth={1.5} className="text-oro2" />
      )}
    </span>
  );
}
