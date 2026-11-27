"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Download, Eye, FileText, Mic, Search } from "lucide-react";
import { CATEGORIAS, EVIDENCIAS, INDICE_PRUEBAS, TESTIMONIOS, archivosDe, tipoArchivo } from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { normalizar } from "@/lib/texto";
import { BOTON, BOTON_ICONO, Chip, EncabezadoPagina, Etiqueta } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

type Fila = {
  clave: string;
  id: string;
  titulo: string;
  origen: "Evidencia" | "Testimonio";
  categoria: string;
  archivo?: string;
  tipo: string;
  href: string;
};

/** Índice documental: todos los archivos del expediente en una sola tabla. */
export function Documentacion() {
  const [hash, setHash] = useHash();
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState<"todos" | "pdf" | "imagen" | "pendiente">("todos");

  const filas = useMemo<Fila[]>(() => {
    const r: Fila[] = [];
    for (const e of EVIDENCIAS) {
      const cat = CATEGORIAS.find((c) => c.id === e.categoria)!;
      const archivos = archivosDe(e);
      if (archivos.length === 0) r.push({ clave: e.id, id: e.id, titulo: e.nombre, origen: "Evidencia", categoria: cat.nombre, tipo: "pendiente", href: `/evidencias/#${e.id}` });
      archivos.forEach((a, i) =>
        r.push({ clave: `${e.id}-${i}`, id: e.id, titulo: e.nombre, origen: "Evidencia", categoria: cat.nombre, archivo: a, tipo: tipoArchivo(a), href: `/evidencias/#${e.id}` }),
      );
    }
    for (const t of TESTIMONIOS)
      r.push({ clave: t.id, id: t.id, titulo: t.testigo, origen: "Testimonio", categoria: "Testimonios", archivo: t.archivo, tipo: t.archivo ? tipoArchivo(t.archivo) : "pendiente", href: `/testimonios/#${t.id}` });
    return r;
  }, []);

  const visibles = filas.filter((f) => {
    const t = normalizar(q.trim());
    return (tipo === "todos" || f.tipo === tipo) && (!t || normalizar(`${f.id} ${f.titulo} ${f.categoria} ${f.archivo ?? ""}`).includes(t));
  });
  const abierta = EVIDENCIAS.find((e) => e.id === hash);
  const cuenta = (t: string) => filas.filter((f) => f.tipo === t).length;

  return (
    <div className="grid gap-6 pb-4">
      <EncabezadoPagina etiqueta="EVIDENCIAS · ÍNDICE DOCUMENTAL" titulo="Documentación" subtitulo="Inventario de todos los archivos que integran el expediente.">
        <a href={INDICE_PRUEBAS} target="_blank" rel="noreferrer" className={BOTON}><BookOpen size={16} /> Índice de pruebas (P-00)</a>
      </EncabezadoPagina>

      <section className="seccion pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <Chip activo={tipo === "todos"} onClick={() => setTipo("todos")}>Todos ({filas.length})</Chip>
          <Chip activo={tipo === "pdf"} onClick={() => setTipo("pdf")}>PDF ({cuenta("pdf")})</Chip>
          <Chip activo={tipo === "imagen"} onClick={() => setTipo("imagen")}>Imágenes ({cuenta("imagen")})</Chip>
          <Chip activo={tipo === "pendiente"} onClick={() => setTipo("pendiente")}>Pendientes de cargar ({cuenta("pendiente")})</Chip>
          <label className="ml-auto flex h-10 w-[min(340px,100%)] items-center gap-2 rounded-lg border border-linea2 bg-white/[0.04] px-3 text-suave focus-within:border-oro">
            <Search size={17} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar documento…" className="w-full bg-transparent text-[14px] text-texto outline-none" aria-label="Buscar documento" />
          </label>
        </div>

        <table className="mt-5 w-full text-left text-[14px]">
          <thead>
            <tr className="text-[11.5px] tracking-[0.1em] text-suave">
              <th className="py-2 font-semibold">ID</th><th className="font-semibold">DOCUMENTO</th><th className="font-semibold">ORIGEN</th><th className="font-semibold">CATEGORÍA</th><th className="font-semibold">ARCHIVO</th><th className="text-right font-semibold">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((f) => (
              <tr key={f.clave} className="border-t border-linea2">
                <td className="font-mono py-3 pr-4 text-oro2">{f.id}</td>
                <td className="pr-4 font-medium">
                  <span className="flex items-center gap-2">{f.origen === "Evidencia" ? <FileText size={16} className="text-oro" /> : <Mic size={16} className="text-oro" />}{f.titulo}</span>
                </td>
                <td className="pr-4 text-suave">{f.origen}</td>
                <td className="pr-4 text-suave">{f.categoria}</td>
                <td className="pr-4">
                  {f.archivo ? <span className="font-mono text-[12.5px] text-[#dce3ea]">{f.archivo.split("/").pop()} <span className="text-suave">· {f.tipo.toUpperCase()}</span></span>
                    : <Etiqueta clase="border-dashed border-oro bg-[rgb(182_154_101/0.1)] text-oro2">PENDIENTE DE CARGAR</Etiqueta>}
                </td>
                <td className="py-2">
                  <div className="flex justify-end gap-1.5">
                    {f.origen === "Evidencia" ? (
                      <button className={BOTON_ICONO} onClick={() => setHash(f.id)} aria-label={`Abrir ${f.id} en el visor`} title="Abrir en el visor"><Eye size={17} /></button>
                    ) : (
                      <Link className={BOTON_ICONO} href={f.href} aria-label={`Ver ${f.id}`} title="Ver testimonio"><Eye size={17} /></Link>
                    )}
                    {f.archivo ? (
                      <a className={BOTON_ICONO} href={f.archivo} download aria-label="Descargar" title="Descargar"><Download size={17} /></a>
                    ) : (
                      <button className={BOTON_ICONO} disabled aria-label="Sin archivo para descargar" title="Sin archivo"><Download size={17} /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {visibles.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-suave">Sin documentos con esos filtros.</td></tr>}
          </tbody>
        </table>
      </section>

      {abierta && <VisorEvidencia evidencia={abierta} cambiar={setHash} cerrar={() => setHash("")} />}
    </div>
  );
}
