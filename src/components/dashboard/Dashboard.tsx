"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight, Calendar, ChevronLeft, ChevronRight, Clock, FileText, Folder, Globe, Leaf, Mail, Map as MapIcon,
  MapPin, Maximize, Mic, Pause, Play, Presentation, Scale, Search, Ship, Truck, User, Users, Zap,
} from "lucide-react";
import {
  ACONTECIMIENTOS, CASO, CATEGORIAS, EVIDENCIAS, TOTAL_TESTIMONIOS, documentosEnCategoria, type Acontecimiento, type CategoriaId,
} from "@/data/caso";
import { Bandera } from "../Bandera";
import { FichaAcontecimiento } from "./FichaAcontecimiento";

const MapaRuta = dynamic(() => import("./MapaRuta").then((m) => m.MapaRuta), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-items-center text-[13px] text-suave">Cargando mapa…</div>,
});

const ICONO_EVENTO: Record<Acontecimiento["icono"], React.ReactNode> = {
  agave: <Leaf size={17} className="text-suave" />,
  camion: <Truck size={17} className="text-oro" />,
  barco: <Ship size={17} className="text-oro" />,
  inspeccion: <Search size={17} className="text-oro" />,
  detencion: <User size={17} className="text-oro" />,
};

const ICONO_CATEGORIA: Record<CategoriaId, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  comercial: FileText, transporte: Truck, inspeccion: Search, vegetal: Leaf,
  comunicaciones: Mail, periciales: Scale, testimonios: Mic, otros: Folder,
};

const PUNTO_ESTADO = { revisado: "bg-ok", "en-revision": "bg-oro", "sin-archivos": "bg-[#6b7886]" } as const;
const TEXTO_ESTADO = { revisado: "Revisado", "en-revision": "En revisión", "sin-archivos": "Sin archivos" } as const;

function Dato({ icono, etiqueta, children }: { icono: React.ReactNode; etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-[#cdd6df]">{icono}</span>
      <div>
        <div className="text-[13px] text-suave">{etiqueta}</div>
        <div className="text-[15.5px] font-medium">{children}</div>
      </div>
    </div>
  );
}

export function Dashboard() {
  const [activo, setActivo] = useState<number | null>(null);
  const [ficha, setFicha] = useState<number | null>(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const carrusel = useRef<HTMLDivElement>(null);
  const panelMapa = useRef<HTMLElement>(null);

  const seleccionar = useCallback((i: number) => {
    setActivo(i);
    setFicha(i);
  }, []);

  // Reproducción del recorrido: avanza un acontecimiento cada 2.6 s
  useEffect(() => {
    if (!reproduciendo) return;
    const t = setInterval(() => {
      setActivo((a) => {
        const sig = a === null ? 0 : a + 1;
        if (sig >= ACONTECIMIENTOS.length) {
          setReproduciendo(false);
          return a;
        }
        return sig;
      });
    }, 2600);
    return () => clearInterval(t);
  }, [reproduciendo]);

  const progreso = activo === null ? 0 : (activo / (ACONTECIMIENTOS.length - 1)) * 100;
  const evActivo = activo === null ? null : ACONTECIMIENTOS[activo];

  return (
    <div className="grid gap-6">
      {/* ── Fila 1: portada del caso + mapa ───────────────────────────── */}
      <div className="grid min-h-[370px] gap-5 xl:grid-cols-[1.12fr_1fr]">
        <section className="panel">
          {/* Fotografía de campo de agave (licencia CC BY-SA 4.0) */}
          <div className="absolute inset-0 bg-[url(/img/campo-agave.jpg)] bg-[length:75%_auto] bg-[right_62%] bg-no-repeat [filter:saturate(.8)_brightness(1)_contrast(1.05)_hue-rotate(-10deg)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#183458_0%,#183458_25%,rgb(24_52_88/0.82)_42%,rgb(24_52_88/0.05)_75%,rgb(24_52_88/0.3)_100%),linear-gradient(0deg,rgb(21_45_74/0.6),transparent_40%)]" />
          <div className="relative z-10 w-full max-w-[640px] px-8 py-6">
            <span className="font-mono inline-block rounded border border-linea border-l-[3px] border-l-oro bg-[rgb(182_154_101/0.14)] px-3 py-1 text-[13.5px] font-medium tracking-[0.05em] text-oro2">
              EXPEDIENTE: {CASO.expediente}
            </span>
            <h1 className="font-serif mt-4 text-[clamp(40px,3.6vw,54px)] leading-[1.05] font-medium text-[#f6f2e9]">{CASO.nombre}</h1>
            <p className="font-serif mt-1 max-w-[400px] text-[22px] leading-snug text-[#dfe6ec] italic">{CASO.subtitulo}</p>
            <div className="my-4 h-0.5 w-16 bg-oro" />
            <div className="grid grid-cols-2 gap-x-6">
              <div className="grid gap-3">
                <Dato icono={<User size={22} />} etiqueta="Acusado:">{CASO.acusado}</Dato>
                <Dato icono={<Calendar size={22} />} etiqueta="Fecha de apertura:">{CASO.apertura}</Dato>
                <Dato icono={<Globe size={22} />} etiqueta="Países involucrados:">
                  <span className="mt-1 flex gap-2">{CASO.paises.map((p) => <Bandera key={p.codigo} pais={p.codigo} />)}</span>
                </Dato>
              </div>
              <div className="grid gap-3 border-l border-linea2 pl-5">
                <Dato icono={<FileText size={22} />} etiqueta="Evidencias registradas:">{EVIDENCIAS.length}</Dato>
                <Dato icono={<Users size={22} />} etiqueta="Testimonios:">{TOTAL_TESTIMONIOS}</Dato>
                <Dato icono={<span className="block h-5 w-5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e8d3a4,#9c7f4b)]" />} etiqueta="Estado:">
                  <span className="text-oro2">{CASO.estado}</span>
                </Dato>
              </div>
            </div>
          </div>
        </section>

        <section ref={panelMapa} className="panel min-h-[370px]">
          <MapaRuta activo={activo} onSeleccionar={seleccionar} />
          <div className="absolute inset-x-0 top-0 z-[600] flex items-center gap-2.5 bg-gradient-to-b from-[rgb(11_24_40/0.9)] to-transparent px-5 pt-4 pb-6">
            <MapPin size={20} className="text-oro" />
            <h2 className="font-plex text-[17px] font-medium">La Ruta del Agave</h2>
            <Link href="/mapa/" className="ml-auto flex items-center gap-1.5 rounded-md border border-oro bg-[rgb(12_26_43/0.6)] px-3 py-1.5 text-[13px] text-oro2 hover:bg-[rgb(182_154_101/0.15)]">
              Ver recorrido completo <ArrowRight size={14} />
            </Link>
          </div>
          <div className="absolute inset-x-5 bottom-4 z-[600] flex items-center gap-4">
            <button
              onClick={() => { if (!reproduciendo && activo === ACONTECIMIENTOS.length - 1) setActivo(null); setReproduciendo((r) => !r); setFicha(null); }}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-white bg-[rgb(12_26_43/0.6)] hover:border-oro2"
              aria-label={reproduciendo ? "Pausar recorrido" : "Reproducir recorrido"}
            >
              {reproduciendo ? <Pause size={18} fill="#fff" /> : <Play size={18} fill="#fff" className="ml-0.5" />}
            </button>
            <div className="relative flex h-6 flex-1 items-center">
              <div className="absolute inset-x-0 h-[3px] rounded bg-white/25" />
              <div className="absolute left-0 h-[3px] rounded bg-oro2 transition-[width] duration-500" style={{ width: `${progreso}%` }} />
              {ACONTECIMIENTOS.map((a, i) => (
                <button
                  key={a.id}
                  onClick={() => seleccionar(i)}
                  title={`${a.fecha} · ${a.titulo}`}
                  className={`absolute h-3 w-3 -translate-x-1/2 rounded-full ${activo !== null && i <= activo ? "bg-oro2" : "bg-white/55"} hover:scale-125`}
                  style={{ left: `${(i / (ACONTECIMIENTOS.length - 1)) * 100}%` }}
                  aria-label={a.titulo}
                />
              ))}
              {evActivo && (
                <div
                  className="absolute bottom-6 -translate-x-1/2 rounded border border-linea bg-[rgb(12_26_43/0.9)] px-2 py-0.5 text-[12px] whitespace-nowrap transition-[left] duration-500"
                  style={{ left: `${Math.min(Math.max(progreso, 15), 85)}%` }}
                >
                  {evActivo.fecha} · {evActivo.titulo}
                </div>
              )}
            </div>
            <button onClick={() => panelMapa.current?.requestFullscreen?.()} className="text-white hover:text-oro2" aria-label="Mapa en pantalla completa">
              <Maximize size={20} />
            </button>
          </div>
        </section>
      </div>

      {/* ── Fila 2: resumen · accesos · acontecimientos ───────────────── */}
      <div className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-[1.05fr_0.95fr_1.1fr]">
        <section className="seccion min-h-[210px] overflow-hidden">
          {/* Fotografía de puerto (dominio público CC0) */}
          <div className="absolute top-0 right-0 bottom-0 w-[52%] bg-[url(/img/puerto.jpg)] bg-[length:230%_auto] bg-[92%_25%] [filter:saturate(.6)_brightness(.85)_contrast(1.08)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#10223a_45%,rgb(16_34_58/0.15)_82%)]" />
          <div className="relative z-10 flex h-full w-[66%] flex-col">
            <h2 className="titulo-seccion flex items-center gap-2 py-3"><FileText size={18} className="text-oro" /> Resumen del caso</h2>
            <p className="text-[14.5px] leading-relaxed text-[#dce3ea]">
              <b className="text-white">{CASO.acusado}</b>, ciudadano chino y propietario de una empresa valuada en
              <b className="text-white"> 2 mil millones de dólares</b>, es señalado como responsable del envío de
              <b className="text-white"> 2 toneladas</b> de plantas jóvenes de agave azul de México a China, con presunto propósito de producir tequila.
            </p>
            <Link href="/caso/" className="mt-auto mb-1 flex items-center gap-1.5 self-start rounded-md border border-oro px-4 py-1.5 text-[13px] text-oro2 hover:bg-[rgb(182_154_101/0.15)]">
              Leer más <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        <section className="seccion">
          <h2 className="titulo-seccion flex items-center gap-2 py-3"><Zap size={18} className="text-oro" /> Accesos rápidos</h2>
          <div className="grid grid-cols-4 gap-2.5">
            {[
              { href: "/evidencias/", t: "Consultar evidencias", i: Folder },
              { href: "/cronologia/", t: "Ver cronología", i: Clock },
              { href: "/mapa/", t: "Abrir mapa", i: MapIcon },
              { href: "/audiencia/", t: "Iniciar presentación", i: Presentation },
            ].map(({ href, t, i: I }) => (
              <Link key={href} href={href} className="flex h-[130px] flex-col items-center justify-center gap-3 rounded-lg border border-[rgb(220_196_143/0.28)] px-2 text-center text-[14px] leading-tight hover:border-oro hover:bg-[rgb(182_154_101/0.08)]">
                <I size={34} strokeWidth={1.3} className="text-oro" />
                {t}
              </Link>
            ))}
          </div>
        </section>

        <section className="seccion lg:col-span-2 2xl:col-span-1">
          <h2 className="titulo-seccion flex items-center gap-2 py-3">
            <Clock size={18} className="text-oro" /> Acontecimientos relevantes
            <Link href="/cronologia/" className="font-sans ml-auto text-[13px] tracking-normal normal-case text-oro2 underline underline-offset-4">Ver cronología →</Link>
          </h2>
          <ul>
            {[...ACONTECIMIENTOS.keys()].reverse().map((i) => {
              const a = ACONTECIMIENTOS[i];
              const on = activo === i;
              return (
                <li key={a.id}>
                  <button
                    onClick={() => seleccionar(i)}
                    className={`relative grid w-full grid-cols-[16px_118px_1fr_24px] items-center gap-2 border-b border-linea2 py-[7px] text-left text-[13.5px] transition-colors hover:bg-[rgb(182_154_101/0.08)] ${on ? "bg-[rgb(182_154_101/0.1)]" : ""}`}
                  >
                    <span className={`relative z-10 h-[11px] w-[11px] rounded-full border-2 border-oro ${on ? "bg-oro2" : "bg-tinta"}`} />
                    <span className="text-suave">{a.fecha}</span>
                    <span className={`truncate font-medium ${on ? "text-oro2" : ""}`}><span className="text-suave">— </span>{a.titulo}</span>
                    <span className="justify-self-end">{a.bandera && (a.icono === "inspeccion" || a.icono === "detencion") ? <Bandera pais={a.bandera} /> : ICONO_EVENTO[a.icono]}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* ── Fila 3: Centro de evidencias ──────────────────────────────── */}
      <section className="seccion pb-2">
        <h2 className="titulo-seccion flex items-center gap-2 py-3">
          <Folder size={18} className="text-oro" /> Centro de Evidencias
          <Link href="/evidencias/" className="font-sans ml-auto text-[13px] tracking-normal normal-case text-oro2 underline underline-offset-4">Ver todas →</Link>
        </h2>
        <div className="relative px-14">
          <button onClick={() => carrusel.current?.scrollBy({ left: -420, behavior: "smooth" })} className="absolute top-1/2 left-0 z-10 grid h-10 w-10 -translate-y-1/3 place-items-center rounded-full border border-white/35 hover:border-oro" aria-label="Carpetas anteriores"><ChevronLeft size={20} /></button>
          <div ref={carrusel} className="sin-barra flex gap-6 overflow-x-auto px-1 pt-4 pb-1">
            {CATEGORIAS.map((c) => {
              const I = ICONO_CATEGORIA[c.id];
              const n = documentosEnCategoria(c.id);
              return (
                <Link key={c.id} href={`/evidencias/#${c.id}`} className="carpeta" title={`Abrir carpeta: ${c.nombre}`}>
                  <span className="pestana" />
                  <span className="cuerpo flex flex-col items-center justify-center gap-1.5 px-3 text-center">
                    <span className="font-mono absolute top-2 right-2.5 text-[10.5px] text-[#93a3b3]">{c.codigo}</span>
                    <I size={30} strokeWidth={1.3} className="text-oro2" />
                    <span className="text-[14px] leading-tight font-medium">{c.nombre}</span>
                    <span className="flex items-center gap-1.5 text-[12px] text-suave">
                      {n} {c.id === "testimonios" ? "declaraciones" : n === 1 ? "archivo" : "archivos"}
                      <span className="text-linea2">·</span>
                      <span className={`h-2 w-2 rounded-full ${PUNTO_ESTADO[c.estado]}`} />
                      {TEXTO_ESTADO[c.estado]}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
          <button onClick={() => carrusel.current?.scrollBy({ left: 420, behavior: "smooth" })} className="absolute top-1/2 right-0 z-10 grid h-10 w-10 -translate-y-1/3 place-items-center rounded-full border border-white/35 hover:border-oro" aria-label="Carpetas siguientes"><ChevronRight size={20} /></button>
        </div>
        <div className="mx-14 mt-1 h-2 rounded-sm bg-gradient-to-b from-[rgb(182_154_101/0.35)] to-[rgb(182_154_101/0.05)]" />
      </section>

      <p className="text-[11px] text-[#8394a6]">
        Fotografías: “Paisaje agavero (Tequila, Jalisco) I”, Wikimedia Commons, CC BY-SA 4.0 · “CMA CGM Tosca by Night”, Wikimedia Commons, CC0.
        Mapa: Esri World Imagery.
      </p>

      {ficha !== null && <FichaAcontecimiento indice={ficha} cerrar={() => setFicha(null)} />}
    </div>
  );
}
