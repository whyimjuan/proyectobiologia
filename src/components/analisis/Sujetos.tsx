"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Building2, Landmark, Package, User, Network, FileText } from "lucide-react";
import { EVIDENCIAS, RELACIONES, SUJETOS, sujetoPorId, type TipoSujeto } from "@/data/caso";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";
import { useHash } from "@/lib/useHash";
import { Bandera } from "@/components/Bandera";
import { Chip, EncabezadoPagina, Etiqueta } from "@/components/ui";
import { FotoSujeto } from "@/components/FotoSujeto";

export const ICONO_SUJETO: Record<TipoSujeto, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  persona: User, empresa: Building2, autoridad: Landmark, objeto: Package,
};
const NOMBRE_TIPO: Record<TipoSujeto, string> = { persona: "Personas", empresa: "Empresas", autoridad: "Autoridades", objeto: "Objetos" };

export function Sujetos() {
  const [hash, setHash] = useHash();
  const [tipo, setTipo] = useState<TipoSujeto | "todos">("todos");
  const sel = sujetoPorId(hash) ?? SUJETOS[0];

  useEffect(() => {
    if (hash.startsWith("S-")) document.getElementById(`tarjeta-${hash}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [hash]);

  const lista = SUJETOS.filter((s) => tipo === "todos" || s.tipo === tipo);
  const relaciones = RELACIONES.filter((r) => r.de === sel.id || r.a === sel.id);
  const evidencias = EVIDENCIAS.filter((e) => e.sujetos?.includes(sel.id) || relaciones.some((r) => r.evidencias.includes(e.id)));

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EXPEDIENTE · PARTICIPANTES" titulo="Sujetos y entidades" subtitulo="Personas, empresas y autoridades relacionadas con la operación.">
        <Chip activo={tipo === "todos"} onClick={() => setTipo("todos")}>Todos ({SUJETOS.length})</Chip>
        {(Object.keys(NOMBRE_TIPO) as TipoSujeto[]).map((t) => (
          <Chip key={t} activo={tipo === t} onClick={() => setTipo(t)}>{NOMBRE_TIPO[t]} ({SUJETOS.filter((s) => s.tipo === t).length})</Chip>
        ))}
      </EncabezadoPagina>

      <div className="grid gap-6 xl:grid-cols-[1fr_440px]">
        <div className="grid content-start gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {lista.map((s) => {
            const on = s.id === sel.id;
            return (
              <button key={s.id} id={`tarjeta-${s.id}`} onClick={() => setHash(s.id)} className={`panel p-5 text-left transition-colors ${on ? "border-oro2 shadow-[0_0_0_1px_var(--color-oro2)]" : "hover:border-oro"}`}>
                <div className="flex items-start gap-3">
                  <FotoSujeto sujeto={s} tam={48} icono={22} className={s.id === "S-01" ? "border-oro2 bg-[rgb(17_17_17/0.18)]" : "border-linea"} />
                  <div className="min-w-0">
                    <div className="font-mono text-[12px] text-suave">{s.id}</div>
                    <div className="font-plex text-[16.5px] leading-snug font-medium">{s.nombre}</div>
                    <div className="text-[13px] text-oro2">{s.rol}</div>
                  </div>
                  {s.pais && <Bandera pais={s.pais} className="ml-auto shrink-0" />}
                </div>
                {s.rol.startsWith("Testigo") && <div className="mt-3"><Etiqueta clase="border-[rgb(46_125_79/0.5)] bg-[rgb(46_125_79/0.14)] text-[#2e6b47]">TESTIGO DE LA FISCALÍA</Etiqueta></div>}
                {s.situacion && !s.rol.startsWith("Testigo") && <div className="mt-3 text-[12.5px] text-suave">{s.situacion}</div>}
              </button>
            );
          })}
        </div>

        <aside className="panel aparecer self-start p-6 xl:sticky xl:top-[96px]" key={sel.id}>
          {sel.foto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={sel.foto} alt={`Fotografía de ${sel.nombre}`} className="mb-4 aspect-[4/5] w-full border border-linea object-cover object-[50%_20%]" />
          )}
          <div className="flex items-center gap-4">
            <FotoSujeto sujeto={{ ...sel, foto: undefined }} tam={64} icono={30} className="border-oro bg-[rgb(17_17_17/0.12)]" />
            <div>
              <div className="font-mono text-[12.5px] text-oro2">{sel.id} · {sel.rol.toUpperCase()}</div>
              <h2 className="font-serif text-[30px] leading-tight">{sel.nombre}</h2>
            </div>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-texto">{sel.descripcion}</p>
          {sel.situacion && <div className="mt-3"><Etiqueta clase="border-[rgb(17_17_17/0.5)] bg-[rgb(17_17_17/0.14)] text-oro2">{sel.situacion.toUpperCase()}</Etiqueta></div>}

          <h3 className="titulo-seccion mt-6 border-t border-oro pt-3">Relaciones ({relaciones.length})</h3>
          <div className="mt-2 grid gap-1.5">
            {relaciones.map((r) => {
              const otro = sujetoPorId(r.de === sel.id ? r.a : r.de)!;
              const c = ETIQUETA_CORROBORACION[r.corroboracion];
              return (
                <button key={r.id} onClick={() => setHash(otro.id)} className="rounded-md border border-linea2 px-3 py-2 text-left text-[13.5px] hover:border-oro">
                  <div className="flex items-center gap-2"><span className="font-medium">{otro.nombre}</span><span className="ml-auto"><Etiqueta clase={c.clase}>{c.texto}</Etiqueta></span></div>
                  <div className="text-[12.5px] text-suave">{r.de === sel.id ? "→" : "←"} {r.etiqueta}</div>
                </button>
              );
            })}
          </div>

          <h3 className="titulo-seccion mt-6 border-t border-oro pt-3">Evidencias vinculadas</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {evidencias.length === 0 && <span className="text-[13px] text-suave">Sin evidencias vinculadas.</span>}
            {evidencias.map((e) => (
              <Link key={e.id} href={`/evidencias/#${e.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-linea2 px-3 py-1 text-[13px] hover:border-oro">
                <FileText size={13} className="text-oro" /><span className="font-mono text-oro2">{e.id}</span>
              </Link>
            ))}
          </div>

          <Link href={`/relaciones/#${sel.id}`} className="mt-6 flex items-center gap-2 rounded-md border border-oro px-3 py-2 text-[13.5px] text-oro2 hover:bg-[rgb(17_17_17/0.12)]">
            <Network size={16} /> Ver en la red de relaciones
          </Link>
        </aside>
      </div>
    </div>
  );
}
