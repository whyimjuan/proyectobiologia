"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import {
  ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Maximize, Download, FileQuestion, Loader2,
  Highlighter, Underline, Eraser, Trash2,
} from "lucide-react";
import { tipoArchivo } from "@/data/caso";
import { BOTON_ICONO } from "@/components/ui";
import { CapaMarcas, useMarcas, type Herramienta } from "./Marcas";

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];

/**
 * Visor documental: PDF (PDF.js, con páginas y zoom), imágenes (zoom y rotación), audio y video.
 * Si no hay archivo muestra un espacio reservado.
 */
export function VisorArchivo({ archivos, titulo }: { archivos: string[]; titulo: string }) {
  const [indice, setIndice] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [paginas, setPaginas] = useState(0);
  const [zoom, setZoom] = useState(2); // índice en ZOOMS → 1x
  const [giro, setGiro] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const marco = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const pdf = useRef<PDFDocumentProxy | null>(null);
  const tarea = useRef<RenderTask | null>(null);
  const [herramienta, setHerramienta] = useState<Herramienta>("ninguna");
  const [area, setArea] = useState({ w: 800, h: 600 });

  const ruta = archivos[indice];
  const tipo = ruta ? tipoArchivo(ruta) : null;
  const escala = ZOOMS[zoom];
  const { marcas, guardar } = useMarcas(`${ruta}#${tipo === "pdf" ? pagina : 1}`);
  const puedeMarcar = (tipo === "pdf" || tipo === "imagen") && giro === 0;
  const alternar = (h: Herramienta) => setHerramienta((a) => (a === h ? "ninguna" : h));

  // Medir el área visible (para ajustar la imagen al 100% y que la capa de marcas coincida)
  useEffect(() => {
    const el = marco.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setArea({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ruta]);

  // Reiniciar al cambiar de archivo
  const cambiarArchivo = (i: number) => {
    setIndice(i);
    setPagina(1);
    setPaginas(0);
    setGiro(0);
    setError("");
  };

  // Cargar PDF
  useEffect(() => {
    if (tipo !== "pdf" || !ruta) return;
    let cancelado = false;
    let carga: { destroy: () => Promise<void> } | null = null;
    (async () => {
      setCargando(true);
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const tareaCarga = pdfjs.getDocument({ url: ruta });
        carga = tareaCarga;
        const doc = await tareaCarga.promise;
        if (cancelado) return;
        pdf.current = doc;
        setPaginas(doc.numPages);
      } catch {
        if (!cancelado) setError("No se pudo abrir el PDF. Revisa que el archivo exista en /public" + ruta + ".");
      } finally {
        if (!cancelado) setCargando(false);
      }
    })();
    return () => {
      cancelado = true;
      carga?.destroy();
      pdf.current = null;
    };
  }, [ruta, tipo]);

  // Dibujar página del PDF
  useEffect(() => {
    const doc = pdf.current;
    const c = lienzo.current;
    if (tipo !== "pdf" || !doc || !c || !paginas) return;
    let cancelado = false;
    (async () => {
      const p = await doc.getPage(pagina);
      if (cancelado) return;
      // 100% = página completa visible (ajuste a ancho y alto del área)
      const ancho = (marco.current?.clientWidth ?? 800) - 48;
      const alto = (marco.current?.clientHeight ?? 600) - 48;
      const base = p.getViewport({ scale: 1, rotation: giro });
      const ajuste = Math.min(ancho / base.width, alto / base.height);
      const vp = p.getViewport({ scale: ajuste * escala, rotation: giro });
      const dpr = window.devicePixelRatio || 1;
      c.width = Math.floor(vp.width * dpr);
      c.height = Math.floor(vp.height * dpr);
      c.style.width = `${Math.floor(vp.width)}px`;
      c.style.height = `${Math.floor(vp.height)}px`;
      tarea.current?.cancel();
      const t = p.render({ canvas: c, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined });
      tarea.current = t;
      try { await t.promise; } catch { /* render cancelado */ }
    })();
    return () => { cancelado = true; };
  }, [pagina, paginas, escala, giro, tipo]);

  // Atajos de teclado
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(ZOOMS.length - 1, z + 1));
      if (e.key === "-") setZoom((z) => Math.max(0, z - 1));
      if (e.key === "PageDown") setPagina((p) => Math.min(paginas || 1, p + 1));
      if (e.key === "PageUp") setPagina((p) => Math.max(1, p - 1));
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [paginas]);

  const pantallaCompleta = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else marco.current?.parentElement?.requestFullscreen?.();
  };

  if (!ruta) {
    return (
      <div className="grid h-full min-h-[380px] place-items-center rounded-lg border border-dashed border-linea bg-[rgb(255_255_255/0.5)] p-8 text-center">
        <div>
          <FileQuestion size={52} strokeWidth={1.1} className="mx-auto text-oro" />
          <div className="font-serif mt-3 text-[26px]">Archivo pendiente de cargar</div>
          <p className="mx-auto mt-2 max-w-md text-[14px] text-suave">
            Este espacio mostrará el documento de <span className="text-oro2">{titulo}</span> (PDF o imagen) con zoom,
            páginas y metadatos en cuanto se registre el archivo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-lg border border-linea bg-white">
      {/* Barra de herramientas */}
      <div className="flex flex-wrap items-center gap-2 border-b border-linea2 bg-[rgb(255_255_255/0.9)] px-3 py-2">
        {archivos.length > 1 && (
          <select
            value={indice}
            onChange={(e) => cambiarArchivo(Number(e.target.value))}
            className="h-9 rounded-md border border-linea2 bg-panel px-2 text-[13px]"
            aria-label="Archivo"
          >
            {archivos.map((a, i) => <option key={a} value={i}>Archivo {i + 1} · {a.split("/").pop()}</option>)}
          </select>
        )}
        {tipo === "pdf" && (
          <div className="flex items-center gap-1.5">
            <button className={BOTON_ICONO} onClick={() => setPagina((p) => Math.max(1, p - 1))} disabled={pagina <= 1} aria-label="Página anterior"><ChevronLeft size={18} /></button>
            <span className="font-mono min-w-[90px] text-center text-[13px]">
              <input
                value={pagina}
                onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= paginas) setPagina(n); }}
                className="w-9 rounded border border-linea2 bg-transparent text-center"
                aria-label="Número de página"
              /> / {paginas || "…"}
            </span>
            <button className={BOTON_ICONO} onClick={() => setPagina((p) => Math.min(paginas, p + 1))} disabled={pagina >= paginas} aria-label="Página siguiente"><ChevronRight size={18} /></button>
          </div>
        )}
        {(tipo === "pdf" || tipo === "imagen") && (
          <div className="flex items-center gap-1.5">
            <button className={BOTON_ICONO} onClick={() => setZoom((z) => Math.max(0, z - 1))} disabled={zoom === 0} aria-label="Alejar"><ZoomOut size={18} /></button>
            <button onClick={() => setZoom(2)} className="font-mono w-14 text-center text-[13px] text-suave hover:text-texto" title="Restablecer zoom">{Math.round(escala * 100)}%</button>
            <button className={BOTON_ICONO} onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))} disabled={zoom === ZOOMS.length - 1} aria-label="Acercar"><ZoomIn size={18} /></button>
            <button className={BOTON_ICONO} onClick={() => setGiro((g) => (g + 90) % 360)} aria-label="Girar"><RotateCw size={17} /></button>
          </div>
        )}
        {(tipo === "pdf" || tipo === "imagen") && (
          <div className="flex items-center gap-1.5 border-l border-linea2 pl-2" role="group" aria-label="Marcar documento">
            {([
              ["resaltar", Highlighter, "Resaltar (arrastra sobre el texto)"],
              ["subrayar", Underline, "Subrayar (arrastra debajo del texto)"],
              ["borrar", Eraser, "Quitar una marca (tócala)"],
            ] as const).map(([h, Icono, texto]) => (
              <button
                key={h}
                onClick={() => alternar(h)}
                disabled={!puedeMarcar}
                aria-pressed={herramienta === h}
                aria-label={texto}
                title={puedeMarcar ? texto : "Endereza el documento para marcarlo"}
                className={`${BOTON_ICONO} ${herramienta === h ? "!border-oro2 bg-[rgb(255_221_0/0.35)] !text-texto" : ""}`}
              >
                <Icono size={17} />
              </button>
            ))}
            <button
              className={BOTON_ICONO}
              onClick={() => { if (confirm("¿Quitar todas las marcas de esta página?")) guardar([]); }}
              disabled={marcas.length === 0}
              aria-label="Quitar todas las marcas de esta página"
              title="Quitar todas las marcas de esta página"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
        <div className="ml-auto flex items-center gap-1.5">
          <button className={BOTON_ICONO} onClick={pantallaCompleta} aria-label="Pantalla completa"><Maximize size={17} /></button>
          <a className={BOTON_ICONO} href={ruta} download aria-label="Descargar archivo"><Download size={17} /></a>
        </div>
      </div>

      {/* Área del documento */}
      <div ref={marco} className="relative flex-1 overflow-auto p-6">
        {cargando && <div className="absolute inset-0 grid place-items-center text-suave"><Loader2 className="animate-spin" /></div>}
        {error && <div className="grid h-full place-items-center text-center text-[14px] text-oro2">{error}</div>}
        {tipo === "pdf" && !error && (
          <div className="relative mx-auto w-fit shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
            <canvas ref={lienzo} className="block bg-white" />
            {giro === 0 && paginas > 0 && <CapaMarcas marcas={marcas} guardar={guardar} herramienta={herramienta} />}
          </div>
        )}
        {tipo === "imagen" && (
          <div
            className="relative mx-auto w-fit origin-center shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform"
            style={{ transform: `rotate(${giro}deg)`, width: escala === 1 ? undefined : `${escala * 100}%` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ruta}
              alt={titulo}
              draggable={false}
              onError={() => setError("No se encontró la imagen en /public" + ruta + ".")}
              className="block max-w-none select-none"
              style={escala === 1 ? { maxWidth: area.w - 48, maxHeight: area.h - 48 } : { width: "100%" }}
            />
            {giro === 0 && <CapaMarcas marcas={marcas} guardar={guardar} herramienta={herramienta} />}
          </div>
        )}
        {tipo === "audio" && <audio src={ruta} controls className="mx-auto mt-16 w-full max-w-lg" />}
        {tipo === "video" && <video src={ruta} controls className="mx-auto max-h-full w-full" />}
        {tipo === "otro" && (
          <div className="grid h-full place-items-center text-center text-[14px] text-suave">
            Vista previa no disponible para este tipo de archivo. Usa el botón de descarga.
          </div>
        )}
      </div>
    </div>
  );
}
