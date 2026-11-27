"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { ACONTECIMIENTOS_CLAVE as ACONTECIMIENTOS, evidenciaPorId } from "@/data/caso";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";

export function FichaAcontecimiento({ indice, cerrar }: { indice: number; cerrar: () => void }) {
  const a = ACONTECIMIENTOS[indice];
  const c = ETIQUETA_CORROBORACION[a.corroboracion];
  return (
    <div role="dialog" aria-label={`Ficha: ${a.titulo}`} className="aparecer fixed top-[92px] right-6 z-[1500] w-[380px] rounded-xl border border-linea bg-[#16304f] p-5 shadow-[0_24px_48px_rgba(0,0,0,0.45)]">
      <button onClick={cerrar} className="absolute top-4 right-4 text-suave hover:text-white" aria-label="Cerrar ficha"><X size={20} /></button>
      <div className="font-mono text-[12px] tracking-[0.1em] text-oro2">ACONTECIMIENTO CLAVE {indice + 1} DE {ACONTECIMIENTOS.length}</div>
      <h3 className="font-plex mt-1.5 pr-6 text-[19px] font-medium">{a.titulo}</h3>
      <div className="mt-1 text-[13px] text-suave">{a.fecha}{a.hora && `, ${a.hora} h`} · {a.lugar}</div>
      <p className="mt-3 text-[14.5px] leading-relaxed text-[#dde4eb]">{a.descripcion}</p>
      <div className="mt-4 text-[11px] font-semibold tracking-[0.12em] text-suave">EVIDENCIAS RELACIONADAS</div>
      <div className="mt-2 grid gap-1.5">
        {a.evidencias.map((id) => {
          const ev = evidenciaPorId(id);
          return (
            <Link key={id} href={`/evidencias/#${id}`} className="flex justify-between rounded-md border border-linea2 px-3 py-2 text-[13px] hover:border-oro">
              <span className="font-mono text-oro2">{id}</span>
              <span className="text-suave">{ev?.nombre ?? "—"}</span>
            </Link>
          );
        })}
      </div>
      <span className={`mt-4 inline-block rounded border px-2 py-0.5 text-[11px] font-semibold tracking-[0.06em] ${c.clase}`}>{c.texto}</span>
    </div>
  );
}
