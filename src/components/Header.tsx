"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bell, ChevronDown, Search, X, Clock, FileText, LayoutGrid, User, Mic, Scale } from "lucide-react";
import { ACONTECIMIENTOS, CASO, EVIDENCIAS, PROPOSICIONES, SUJETOS, TESTIMONIOS } from "@/data/caso";
import { TODAS_LAS_SECCIONES, seccionActual } from "@/lib/navegacion";
import { normalizar } from "@/lib/texto";
import { Emblema } from "./Emblema";

type Resultado = {
  tipo: "Acontecimiento" | "Evidencia" | "Persona" | "Testimonio" | "Cargo" | "Sección";
  titulo: string; detalle: string; href: string;
};
const ICONO_RESULTADO = { Acontecimiento: Clock, Evidencia: FileText, Persona: User, Testimonio: Mic, Cargo: Scale, "Sección": LayoutGrid };

function useClickFuera<T extends HTMLElement>(abierto: boolean, cerrar: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!abierto) return;
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cerrar();
    };
    const k = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    document.addEventListener("mousedown", h);
    document.addEventListener("keydown", k);
    return () => {
      document.removeEventListener("mousedown", h);
      document.removeEventListener("keydown", k);
    };
  }, [abierto, cerrar]);
  return ref;
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const seccion = seccionActual(pathname);

  const [q, setQ] = useState("");
  const [buscando, setBuscando] = useState(false);
  const [avisos, setAvisos] = useState(false);
  const [perfil, setPerfil] = useState(false);

  const refBuscar = useClickFuera<HTMLDivElement>(buscando, () => setBuscando(false));
  const refAvisos = useClickFuera<HTMLDivElement>(avisos, () => setAvisos(false));
  const refPerfil = useClickFuera<HTMLDivElement>(perfil, () => setPerfil(false));
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl+K enfoca el buscador
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setBuscando(true);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const resultados = useMemo<Resultado[]>(() => {
    const t = normalizar(q.trim());
    if (!t) return [];
    const r: Resultado[] = [];
    for (const a of ACONTECIMIENTOS)
      if (normalizar(`${a.id} ${a.titulo} ${a.lugar} ${a.descripcion} ${a.fecha}`).includes(t))
        r.push({ tipo: "Acontecimiento", titulo: a.titulo, detalle: `${a.fecha} · ${a.lugar}`, href: `/cronologia/#${a.id}` });
    for (const e of EVIDENCIAS)
      if (normalizar(`${e.id} ${e.nombre} ${e.descripcion} ${e.categoria} ${e.folio ?? ""} ${e.fuente}`).includes(t))
        r.push({ tipo: "Evidencia", titulo: `${e.id} · ${e.nombre}`, detalle: e.fecha, href: `/evidencias/#${e.id}` });
    for (const s of SUJETOS)
      if (normalizar(`${s.id} ${s.nombre} ${s.rol} ${s.descripcion}`).includes(t))
        r.push({ tipo: "Persona", titulo: s.nombre, detalle: s.rol, href: `/sujetos/#${s.id}` });
    for (const x of TESTIMONIOS)
      if (normalizar(`${x.id} ${x.testigo} ${x.resumen}`).includes(t))
        r.push({ tipo: "Testimonio", titulo: `${x.id} · ${x.testigo}`, detalle: x.calidad, href: `/testimonios/#${x.id}` });
    for (const p of PROPOSICIONES)
      if (normalizar(`${p.id} ${p.cargo} ${p.hecho} ${p.fundamento}`).includes(t))
        r.push({ tipo: "Cargo", titulo: `${p.id} · ${p.cargo}`, detalle: p.fundamento, href: `/matriz/#${p.id}` });
    if (normalizar(`${CASO.acusado} ${CASO.resumen}`).includes(t))
      r.push({ tipo: "Sección", titulo: `Información del caso`, detalle: `Acusado: ${CASO.acusado}`, href: "/caso/" });
    for (const s of TODAS_LAS_SECCIONES)
      if (normalizar(s.titulo).includes(t)) r.push({ tipo: "Sección", titulo: s.titulo, detalle: "Ir a la sección", href: s.href });
    return r.slice(0, 10);
  }, [q]);

  const ir = (href: string) => {
    setBuscando(false);
    setQ("");
    router.push(href);
  };

  return (
    <header className="sticky top-0 z-[1200] flex h-[78px] shrink-0 items-center gap-5 border-b border-linea bg-[rgb(16_34_58/0.92)] px-6 backdrop-blur">
      <div className="flex min-w-0 items-center gap-4 border-l-2 border-oro pl-4">
        <Emblema size={40} className="shrink-0" />
        <div className="min-w-0">
          <div className="font-plex truncate text-[16px] font-medium tracking-[0.04em]">
            {CASO.institucion.toUpperCase()}
          </div>
          <div className="flex items-center gap-2 text-[13px] text-suave">
            <span className="truncate">{seccion.titulo}</span>
            <span className="text-linea2">|</span>
            <span className="font-mono text-oro2">{CASO.expediente}</span>
          </div>
        </div>
      </div>

      {/* Buscador global */}
      <div ref={refBuscar} className="relative ml-auto w-[min(380px,26vw)]">
        <label className="flex h-10 items-center gap-2 rounded-lg border border-[rgb(220_226_232/0.22)] bg-white/[0.04] px-3 text-suave focus-within:border-oro">
          <Search size={17} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setBuscando(true); }}
            onFocus={() => setBuscando(true)}
            onKeyDown={(e) => { if (e.key === "Enter" && resultados[0]) ir(resultados[0].href); }}
            placeholder="Buscar en el expediente…"
            className="w-full bg-transparent text-[14px] text-texto outline-none placeholder:text-suave/80"
            aria-label="Buscar documentos, personas y acontecimientos"
          />
          {q ? (
            <button onClick={() => setQ("")} aria-label="Limpiar búsqueda"><X size={15} /></button>
          ) : (
            <kbd className="font-mono hidden xl:inline rounded border border-linea2 px-1.5 text-[10.5px]">Ctrl K</kbd>
          )}
        </label>
        {buscando && q.trim() && (
          <div className="aparecer absolute right-0 left-0 mt-2 overflow-hidden rounded-lg border border-linea bg-[#132a46] shadow-2xl">
            {resultados.length === 0 ? (
              <div className="px-4 py-3 text-[13px] text-suave">Sin resultados para “{q}”.</div>
            ) : (
              resultados.map((r) => {
                const I = ICONO_RESULTADO[r.tipo];
                return (
                <button key={r.href + r.titulo} onClick={() => ir(r.href)} className="flex w-full items-start gap-3 px-4 py-2.5 text-left hover:bg-white/5">
                  <I size={16} className="mt-0.5 shrink-0 text-oro2" />
                  <span className="min-w-0">
                    <span className="block truncate text-[14px]">{r.titulo}</span>
                    <span className="block truncate text-[12px] text-suave">{r.tipo} · {r.detalle}</span>
                  </span>
                </button>
                );
              })
            )}
          </div>
        )}
      </div>

      <span className="hidden rounded border border-linea px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-oro2 lg:inline">
        SIMULACIÓN ACADÉMICA
      </span>

      {/* Avisos */}
      <div ref={refAvisos} className="relative">
        <button onClick={() => setAvisos((v) => !v)} className="relative text-[#d3dbe3] hover:text-white" aria-label="Últimos avisos">
          <Bell size={22} />
          <span className="absolute -top-1.5 -right-2 grid h-4 w-4 place-items-center rounded-full bg-[#b5473a] text-[10px] font-semibold text-white">2</span>
        </button>
        {avisos && (
          <div className="aparecer absolute right-0 mt-3 w-80 rounded-lg border border-linea bg-[#132a46] p-2 shadow-2xl">
            <div className="px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-suave">ÚLTIMOS AVISOS</div>
            {ACONTECIMIENTOS.slice(-2).reverse().map((a) => (
              <Link key={a.id} href={`/cronologia/#${a.id}`} onClick={() => setAvisos(false)} className="block rounded-md px-3 py-2 hover:bg-white/5">
                <span className="block text-[14px]">{a.titulo}</span>
                <span className="block text-[12px] text-suave">{a.fecha} · {a.lugar}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Perfil de demostración */}
      <div ref={refPerfil} className="relative">
        <button onClick={() => setPerfil((v) => !v)} className="flex items-center gap-1.5 text-suave hover:text-white" aria-label="Perfil de usuario">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-[rgb(220_226_232/0.35)] font-medium text-white">FD</span>
          <ChevronDown size={16} />
        </button>
        {perfil && (
          <div className="aparecer absolute right-0 mt-3 w-64 rounded-lg border border-linea bg-[#132a46] p-2 shadow-2xl">
            <div className="px-3 py-2">
              <div className="text-[14px] font-medium">Fiscal de demostración</div>
              <div className="text-[12px] text-suave">Equipo de la Fiscalía · Usuario de demostración</div>
            </div>
            <div className="my-1 border-t border-linea2" />
            <Link href="/audiencia/" onClick={() => setPerfil(false)} className="block rounded-md px-3 py-2 text-[14px] hover:bg-white/5">Iniciar modo presentación</Link>
            <Link href="/caso/" onClick={() => setPerfil(false)} className="block rounded-md px-3 py-2 text-[14px] hover:bg-white/5">Información del caso</Link>
          </div>
        )}
      </div>
    </header>
  );
}
