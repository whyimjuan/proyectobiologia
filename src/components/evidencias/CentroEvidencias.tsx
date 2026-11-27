"use client";

import { useMemo, useState } from "react";
import { Search, LayoutGrid, List, FileText, Image as ImageIcon, FileQuestion, Film, Music } from "lucide-react";
import {
  CATEGORIAS, EVIDENCIAS, acontecimientosDe, archivosDe, tipoArchivo, type CategoriaId, type EstadoEvidencia, type Evidencia,
} from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { normalizar } from "@/lib/texto";
import { Chip, EncabezadoPagina, ESTADO_EVIDENCIA, Etiqueta } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

function Miniatura({ e }: { e: Evidencia }) {
  const a = archivosDe(e)[0];
  const t = a ? tipoArchivo(a) : null;
  if (t === "imagen")
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={a} alt="" className="h-full w-full object-cover" />;
  const Icono = t === "pdf" ? FileText : t === "video" ? Film : t === "audio" ? Music : a ? ImageIcon : FileQuestion;
  return (
    <div className="grid h-full w-full place-items-center bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.025)_0_10px,transparent_10px_20px)]">
      <div className="text-center">
        <Icono size={38} strokeWidth={1.2} className="mx-auto text-oro" />
        <div className="mt-1.5 text-[11px] tracking-[0.12em] text-suave">{t ? t.toUpperCase() : "PENDIENTE DE CARGAR"}</div>
      </div>
    </div>
  );
}

export function CentroEvidencias() {
  const [hash, setHash] = useHash();
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState<EstadoEvidencia | "todos">("todos");
  const [vista, setVista] = useState<"tarjetas" | "lista">("tarjetas");

  const categoria = (CATEGORIAS.some((c) => c.id === hash) ? hash : "todas") as CategoriaId | "todas";
  const abierta = EVIDENCIAS.find((e) => e.id === hash);

  const lista = useMemo(() => {
    const t = normalizar(q.trim());
    return EVIDENCIAS.filter(
      (e) =>
        (categoria === "todas" || e.categoria === categoria) &&
        (estado === "todos" || e.estado === estado) &&
        (!t || normalizar(`${e.id} ${e.nombre} ${e.descripcion} ${e.fuente} ${e.fecha}`).includes(t)),
    );
  }, [q, categoria, estado]);

  const registradas = EVIDENCIAS.filter((e) => !e.pendiente).length;
  const conArchivo = EVIDENCIAS.filter((e) => archivosDe(e).length).length;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EVIDENCIAS · ACS-2026-001" titulo="Centro de evidencias" subtitulo="Acervo probatorio del expediente, clasificado por categoría.">
        <div className="flex gap-6 text-right">
          {[["Evidencias", EVIDENCIAS.length], ["Registradas", registradas], ["Con archivo", conArchivo]].map(([k, v]) => (
            <div key={k}><div className="font-serif text-[34px] leading-none text-oro2">{v}</div><div className="text-[12px] tracking-[0.1em] text-suave uppercase">{k}</div></div>
          ))}
        </div>
      </EncabezadoPagina>

      {/* Categorías */}
      <section className="seccion pt-4">
        <div className="flex flex-wrap gap-2">
          <Chip activo={categoria === "todas"} onClick={() => setHash("")}>Todas ({EVIDENCIAS.length})</Chip>
          {CATEGORIAS.filter((c) => c.id !== "testimonios").map((c) => (
            <Chip key={c.id} activo={categoria === c.id} onClick={() => setHash(c.id)}>
              {c.nombre} ({EVIDENCIAS.filter((e) => e.categoria === c.id).length})
            </Chip>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="flex h-10 w-[min(380px,100%)] items-center gap-2 rounded-lg border border-linea2 bg-white/[0.04] px-3 text-suave focus-within:border-oro">
            <Search size={17} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrar por ID, nombre, fuente…" className="w-full bg-transparent text-[14px] text-texto outline-none" aria-label="Filtrar evidencias" />
          </label>
          <select value={estado} onChange={(e) => setEstado(e.target.value as EstadoEvidencia | "todos")} className="h-10 rounded-lg border border-linea2 bg-panel px-3 text-[14px]" aria-label="Filtrar por estado">
            <option value="todos">Todos los estados</option>
            <option value="revisado">Revisado</option>
            <option value="en-revision">En revisión</option>
            <option value="sin-archivos">Sin archivos</option>
          </select>
          <span className="text-[13px] text-suave">{lista.length} resultado{lista.length !== 1 && "s"}</span>
          <div className="ml-auto flex overflow-hidden rounded-md border border-linea2">
            <button onClick={() => setVista("tarjetas")} aria-pressed={vista === "tarjetas"} className={`grid h-9 w-10 place-items-center ${vista === "tarjetas" ? "bg-[rgb(182_154_101/0.18)] text-oro2" : "text-suave"}`} aria-label="Vista en tarjetas"><LayoutGrid size={17} /></button>
            <button onClick={() => setVista("lista")} aria-pressed={vista === "lista"} className={`grid h-9 w-10 place-items-center ${vista === "lista" ? "bg-[rgb(182_154_101/0.18)] text-oro2" : "text-suave"}`} aria-label="Vista en lista"><List size={17} /></button>
          </div>
        </div>
      </section>

      {lista.length === 0 && <div className="py-10 text-center text-suave">Ninguna evidencia coincide con los filtros.</div>}

      {vista === "tarjetas" ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {lista.map((e) => {
            const cat = CATEGORIAS.find((c) => c.id === e.categoria)!;
            const est = ESTADO_EVIDENCIA[e.estado];
            return (
              <button key={e.id} id={e.id} onClick={() => setHash(e.id)} className="panel group text-left transition-transform hover:-translate-y-0.5 hover:border-oro">
                <div className="h-40 overflow-hidden border-b border-linea2 bg-[#0e1f34]"><Miniatura e={e} /></div>
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] text-oro2">{e.id}</span>
                    <span className="ml-auto"><Etiqueta clase={est.clase}>{est.texto}</Etiqueta></span>
                  </div>
                  <div className="font-plex mt-1.5 text-[16px] leading-snug font-medium">{e.nombre}</div>
                  <div className="mt-1 text-[12.5px] text-suave">{cat.codigo} · {cat.nombre}</div>
                  <div className="mt-2 text-[12.5px] text-suave">{e.fecha} · {acontecimientosDe(e.id).map((a) => a.id).join(", ") || "sin acontecimiento"}</div>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <table className="w-full text-left text-[14px]">
          <thead>
            <tr className="text-[11.5px] tracking-[0.1em] text-suave">
              <th className="py-2 font-semibold">ID</th><th className="font-semibold">EVIDENCIA</th><th className="font-semibold">CATEGORÍA</th><th className="font-semibold">FECHA</th><th className="font-semibold">ACONTECIMIENTOS</th><th className="font-semibold">ESTADO</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((e) => {
              const est = ESTADO_EVIDENCIA[e.estado];
              return (
                <tr key={e.id} id={e.id} onClick={() => setHash(e.id)} className="cursor-pointer border-t border-linea2 hover:bg-white/[0.03]">
                  <td className="font-mono py-3 pr-4 text-oro2">{e.id}</td>
                  <td className="pr-4 font-medium">{e.nombre}</td>
                  <td className="pr-4 text-suave">{CATEGORIAS.find((c) => c.id === e.categoria)?.nombre}</td>
                  <td className="pr-4 text-suave">{e.fecha}</td>
                  <td className="font-mono pr-4 text-[13px] text-suave">{acontecimientosDe(e.id).map((a) => a.id).join(", ")}</td>
                  <td><Etiqueta clase={est.clase}>{est.texto}</Etiqueta></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {abierta && <VisorEvidencia evidencia={abierta} cambiar={setHash} cerrar={() => setHash(categoria === "todas" ? "" : categoria)} />}
    </div>
  );
}
