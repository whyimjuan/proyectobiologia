"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft, ChevronRight, Maximize, Minimize, X, LayoutGrid, Timer, FileText, MapPin, RotateCcw,
} from "lucide-react";
import {
  ACONTECIMIENTOS, CASO, EVIDENCIAS, PROPOSICIONES, SUJETOS, archivosDe, evidenciaPorId, solidez,
} from "@/data/caso";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";
import { useHash } from "@/lib/useHash";
import { Bandera } from "@/components/Bandera";
import { Emblema } from "@/components/Emblema";
import { Etiqueta, SOLIDEZ } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";
import { ICONO_SUJETO } from "@/components/analisis/Sujetos";

type Diapositiva = { titulo: string; render: (abrir: (id: string) => void) => React.ReactNode };

const FOTO: Record<string, string> = { "AC-01": "/img/campo-agave.jpg", "AC-02": "/img/campo-agave.jpg", "AC-03": "/img/puerto.jpg", "AC-04": "/img/puerto.jpg" };

function Rotulo({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[clamp(13px,1.1vw,17px)] tracking-[0.14em] text-oro2">{children}</div>;
}
function Titulo({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif mt-2 text-[clamp(40px,4.4vw,76px)] leading-[1.05] font-medium text-[#f6f2e9]">{children}</h2>;
}

const DIAPOSITIVAS: Diapositiva[] = [
  {
    titulo: "Portada",
    render: () => (
      <div className="relative h-full overflow-hidden">
        <div className="absolute inset-0 bg-[url(/img/campo-agave.jpg)] bg-cover bg-center [filter:saturate(.75)_brightness(.85)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10223a_0%,rgb(16_34_58/0.88)_45%,rgb(16_34_58/0.2)_100%)]" />
        <div className="relative flex h-full flex-col justify-center px-[7vw]">
          <div className="flex items-center gap-4"><Emblema size={64} /><Rotulo>{CASO.institucion.toUpperCase()}<br />{CASO.fiscalia.toUpperCase()}</Rotulo></div>
          <div className="font-mono mt-10 inline-block self-start rounded border border-linea border-l-[3px] border-l-oro bg-[rgb(182_154_101/0.14)] px-4 py-1.5 text-[clamp(14px,1.2vw,20px)] text-oro2">EXPEDIENTE {CASO.expediente}</div>
          <h1 className="font-serif mt-5 text-[clamp(64px,7.5vw,132px)] leading-none font-medium text-[#f6f2e9]">{CASO.nombre}</h1>
          <p className="font-serif mt-3 max-w-[48vw] text-[clamp(22px,2.2vw,38px)] text-[#dfe6ec] italic">{CASO.subtitulo}</p>
          <div className="my-8 h-0.5 w-24 bg-oro" />
          <div className="text-[clamp(16px,1.4vw,24px)] text-[#dce3ea]">Acusado: <b className="font-medium">{CASO.acusado}</b> · Exposición del equipo de la Fiscalía</div>
        </div>
      </div>
    ),
  },
  {
    titulo: "Resumen del caso",
    render: () => (
      <div className="grid h-full content-center gap-10 px-[7vw] lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Rotulo>EL CASO</Rotulo>
          <Titulo>¿Qué ocurrió?</Titulo>
          <p className="font-serif mt-6 text-[clamp(22px,2vw,36px)] leading-relaxed text-[#e6ebf0]">{CASO.resumen}</p>
        </div>
        <dl className="grid content-center gap-5 border-l border-linea pl-10 text-[clamp(17px,1.4vw,24px)]">
          {[["Material", CASO.material], ["Origen", "Arandas, Jalisco"], ["Salida", "Puerto de Manzanillo"], ["Destino", "China"], ["Detención", "Alemania · septiembre"]].map(([k, v]) => (
            <div key={k}><dt className="text-[0.7em] tracking-[0.12em] text-suave uppercase">{k}</dt><dd className="font-medium">{v}</dd></div>
          ))}
        </dl>
      </div>
    ),
  },
  ...ACONTECIMIENTOS.map<Diapositiva>((a, i) => ({
    titulo: a.titulo,
    render: (abrir) => {
      const c = ETIQUETA_CORROBORACION[a.corroboracion];
      const foto = FOTO[a.id];
      return (
        <div className="relative h-full overflow-hidden">
          {foto && <div className="absolute inset-y-0 right-0 w-[48%] bg-cover bg-center [filter:saturate(.7)_brightness(.8)]" style={{ backgroundImage: `url(${foto})` }} />}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#10223a_0%,#10223a_48%,rgb(16_34_58/0.35)_75%,rgb(16_34_58/0.15)_100%)]" />
          <div className="relative flex h-full max-w-[60vw] flex-col justify-center px-[7vw]">
            <Rotulo>ACONTECIMIENTO {i + 1} DE {ACONTECIMIENTOS.length} · {a.fecha.toUpperCase()}</Rotulo>
            <Titulo>{a.titulo}</Titulo>
            <div className="mt-4 flex items-center gap-3 text-[clamp(17px,1.5vw,26px)] text-suave">{a.bandera && <Bandera pais={a.bandera} className="!h-[20px] !w-[30px]" />}<MapPin size={22} /> {a.lugar}</div>
            <p className="mt-6 text-[clamp(20px,1.8vw,32px)] leading-relaxed text-[#e6ebf0]">{a.descripcion}</p>
            {!a.fechaExacta && <p className="mt-3 text-[clamp(14px,1.1vw,18px)] text-suave">Fecha exacta no disponible en el expediente.</p>}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Etiqueta clase={c.clase}>{c.texto}</Etiqueta>
              {a.evidencias.map((id) => (
                <button key={id} onClick={() => abrir(id)} className="inline-flex items-center gap-2 rounded-full border border-oro px-4 py-2 text-[clamp(14px,1.1vw,18px)] text-oro2 hover:bg-[rgb(182_154_101/0.15)]">
                  <FileText size={18} /> {id} · {evidenciaPorId(id)?.nombre}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    },
  })),
  {
    titulo: "Participantes",
    render: () => (
      <div className="flex h-full flex-col justify-center px-[7vw]">
        <Rotulo>SUJETOS Y ENTIDADES</Rotulo>
        <Titulo>Cada eslabón de la operación</Titulo>
        <div className="mt-10 grid grid-cols-3 gap-4">
          {SUJETOS.map((s) => {
            const I = ICONO_SUJETO[s.tipo];
            return (
              <div key={s.id} className={`flex items-center gap-4 rounded-xl border p-4 ${s.id === "S-01" ? "border-oro2 bg-[rgb(182_154_101/0.14)]" : "border-linea2"}`}>
                <I size={30} className="shrink-0 text-oro2" />
                <div><div className="text-[clamp(16px,1.35vw,23px)] font-medium">{s.nombre}</div><div className="text-[clamp(13px,1.05vw,18px)] text-oro2">{s.rol}</div></div>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  {
    titulo: "Matriz probatoria",
    render: () => (
      <div className="flex h-full flex-col justify-center px-[7vw]">
        <Rotulo>LO QUE LA FISCALÍA DEMOSTRARÁ</Rotulo>
        <Titulo>Hechos y pruebas</Titulo>
        <div className="mt-8 grid gap-2.5">
          {PROPOSICIONES.map((p) => {
            const s = solidez(p);
            const sol = SOLIDEZ[s.estado];
            return (
              <div key={p.id} className="grid grid-cols-[80px_1fr_260px_150px] items-center gap-5 rounded-lg border border-linea2 px-5 py-3 text-[clamp(15px,1.25vw,22px)]">
                <span className="font-mono text-oro2">{p.id}</span>
                <span>{p.hecho}</span>
                <span className="font-mono text-[0.8em] text-suave">{[...p.evidencias, ...p.testimonios].join(" · ")}</span>
                <Etiqueta clase={sol.clase}>{sol.texto}</Etiqueta>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  {
    titulo: "Evidencias",
    render: (abrir) => (
      <div className="flex h-full flex-col justify-center px-[7vw]">
        <Rotulo>ACERVO PROBATORIO</Rotulo>
        <Titulo>Evidencias de la Fiscalía</Titulo>
        <div className="mt-10 grid grid-cols-4 gap-4">
          {EVIDENCIAS.map((e) => (
            <button key={e.id} onClick={() => abrir(e.id)} className="rounded-xl border border-linea p-5 text-left hover:border-oro2 hover:bg-[rgb(182_154_101/0.08)]">
              <FileText size={30} className="text-oro" />
              <div className="font-mono mt-3 text-[clamp(14px,1.1vw,19px)] text-oro2">{e.id}</div>
              <div className="text-[clamp(16px,1.3vw,22px)] leading-snug">{e.nombre}</div>
              <div className="mt-1 text-[clamp(12px,0.95vw,16px)] text-suave">{archivosDe(e).length ? "Abrir documento" : "Archivo pendiente"}</div>
            </button>
          ))}
        </div>
      </div>
    ),
  },
  {
    titulo: "Conclusión",
    render: () => (
      <div className="relative h-full overflow-hidden">
        <div className="absolute inset-0 bg-[url(/img/puerto.jpg)] bg-cover bg-[center_70%] [filter:saturate(.6)_brightness(.6)]" />
        <div className="absolute inset-0 bg-[rgb(16_34_58/0.82)]" />
        <div className="relative flex h-full flex-col items-center justify-center px-[10vw] text-center">
          <Emblema size={84} />
          <Rotulo>CONCLUSIÓN DE LA FISCALÍA</Rotulo>
          <p className="font-serif mt-6 text-[clamp(28px,3vw,54px)] leading-snug text-[#f6f2e9]">
            Aunque no firmó ni despachó, la operación respondió a la empresa de {CASO.acusado}. La Fiscalía solicitará que se le
            declare responsable del envío ilícito de agave azul.
          </p>
          <div className="mt-8 h-0.5 w-24 bg-oro" />
          <div className="mt-6 text-[clamp(14px,1.1vw,18px)] tracking-[0.14em] text-oro2">JUSTICIA • INVESTIGACIÓN • VERDAD</div>
        </div>
      </div>
    ),
  },
];

function useCronometro() {
  const [inicio, setInicio] = useState(() => Date.now());
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((ahora - inicio) / 1000));
  return { texto: `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`, reiniciar: () => { setInicio(Date.now()); setAhora(Date.now()); } };
}

export function ModoAudiencia() {
  const router = useRouter();
  const [hash, setHash] = useHash();
  const n = Math.min(Math.max((parseInt(hash, 10) || 1) - 1, 0), DIAPOSITIVAS.length - 1);
  const [indice, setIndice] = useState(false);
  const [completa, setCompleta] = useState(false);
  const [evAbierta, setEvAbierta] = useState<string | null>(null);
  const crono = useCronometro();

  const ir = useCallback((i: number) => setHash(String(Math.min(Math.max(i, 0), DIAPOSITIVAS.length - 1) + 1)), [setHash]);
  const salir = useCallback(() => { if (document.fullscreenElement) document.exitFullscreen(); router.push("/"); }, [router]);
  const alternarCompleta = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());

  useEffect(() => {
    const f = () => setCompleta(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);

  useEffect(() => {
    if (evAbierta) return; // el visor maneja sus propias teclas
    const h = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); ir(n + 1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) ir(n - 1);
      if (e.key === "Home") ir(0);
      if (e.key === "End") ir(DIAPOSITIVAS.length - 1);
      if (e.key.toLowerCase() === "f") alternarCompleta();
      if (e.key.toLowerCase() === "g") setIndice((v) => !v);
      if (e.key === "Escape" && !document.fullscreenElement) { if (indice) setIndice(false); else salir(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [n, ir, salir, indice, evAbierta]);

  const ev = evAbierta ? evidenciaPorId(evAbierta) : null;
  const d = DIAPOSITIVAS[n];

  return (
    <div className="fixed inset-0 z-[1800] flex flex-col bg-tinta">
      <div key={n} className="aparecer relative min-h-0 flex-1">{d.render(setEvAbierta)}</div>

      {/* Barra de control */}
      <div className="relative flex items-center gap-3 border-t border-linea bg-[rgb(9_20_34/0.92)] px-5 py-2.5 text-[13px]">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-white/10"><div className="h-full bg-oro2 transition-[width] duration-300" style={{ width: `${((n + 1) / DIAPOSITIVAS.length) * 100}%` }} /></div>
        <span className="text-[11px] font-semibold tracking-[0.12em] text-oro2">MATERIAL FICTICIO — SIMULACIÓN ACADÉMICA</span>
        <span className="text-suave">· {CASO.expediente} · {d.titulo}</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono flex items-center gap-1.5 text-suave" title="Tiempo de exposición"><Timer size={15} /> {crono.texto}</span>
          <button onClick={crono.reiniciar} className="grid h-8 w-8 place-items-center rounded text-suave hover:text-white" aria-label="Reiniciar cronómetro"><RotateCcw size={15} /></button>
          <button onClick={() => ir(n - 1)} disabled={n === 0} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro disabled:opacity-30" aria-label="Diapositiva anterior"><ChevronLeft size={17} /></button>
          <span className="font-mono w-14 text-center">{n + 1} / {DIAPOSITIVAS.length}</span>
          <button onClick={() => ir(n + 1)} disabled={n === DIAPOSITIVAS.length - 1} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro disabled:opacity-30" aria-label="Diapositiva siguiente"><ChevronRight size={17} /></button>
          <button onClick={() => setIndice((v) => !v)} className={`grid h-8 w-8 place-items-center rounded border ${indice ? "border-oro text-oro2" : "border-linea2"} hover:border-oro`} aria-label="Índice de diapositivas (G)"><LayoutGrid size={16} /></button>
          <button onClick={alternarCompleta} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro" aria-label="Pantalla completa (F)">{completa ? <Minimize size={16} /> : <Maximize size={16} />}</button>
          <button onClick={salir} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro" aria-label="Salir del modo presentación"><X size={17} /></button>
        </div>
      </div>

      {indice && (
        <div className="aparecer absolute inset-x-0 bottom-[54px] z-10 border-t border-linea bg-[rgb(12_26_43/0.97)] p-5">
          <div className="grid grid-cols-5 gap-3 xl:grid-cols-6">
            {DIAPOSITIVAS.map((x, i) => (
              <button key={x.titulo + i} onClick={() => { ir(i); setIndice(false); }} className={`rounded-lg border px-3 py-3 text-left text-[13px] ${i === n ? "border-oro2 bg-[rgb(182_154_101/0.15)]" : "border-linea2 hover:border-oro"}`}>
                <span className="font-mono block text-oro2">{String(i + 1).padStart(2, "0")}</span>{x.titulo}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-suave">Atajos: ← → avanzar · F pantalla completa · G índice · Esc salir</p>
        </div>
      )}

      {ev && <VisorEvidencia evidencia={ev} cambiar={setEvAbierta} cerrar={() => setEvAbierta(null)} />}
    </div>
  );
}
