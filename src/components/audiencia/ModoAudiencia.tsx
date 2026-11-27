"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft, ChevronRight, Maximize, Minimize, X, LayoutGrid, Timer, FileText, MapPin, RotateCcw, Mic, Quote,
} from "lucide-react";
import {
  ACONTECIMIENTOS_CLAVE, CASO, EVIDENCIAS, PROPOSICIONES, SUJETOS, TESTIMONIOS, evidenciaPorId, solidez, type Sitio,
} from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { Bandera } from "@/components/Bandera";
import { Emblema } from "@/components/Emblema";
import { Etiqueta, SOLIDEZ } from "@/components/ui";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";
import { ICONO_SUJETO } from "@/components/analisis/Sujetos";

type Diapositiva = { titulo: string; render: (abrir: (id: string) => void) => React.ReactNode };

const FOTO: Partial<Record<Sitio, string>> = {
  arandas: "/img/campo-agave.jpg", ruta: "/img/campo-agave.jpg", pacifico: "/img/puerto.jpg", qinzhou: "/img/puerto.jpg",
};
const CAPTURA = "/evidencias/P-09-captura.png";

function Rotulo({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[clamp(13px,1.1vw,17px)] tracking-[0.14em] text-oro2">{children}</div>;
}
function Titulo({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif mt-2 text-[clamp(40px,4.4vw,76px)] leading-[1.05] font-medium text-[#f6f2e9]">{children}</h2>;
}
function BotonPrueba({ id, abrir }: { id: string; abrir: (id: string) => void }) {
  return (
    <button onClick={() => abrir(id)} className="inline-flex items-center gap-2 rounded-full border border-oro px-4 py-2 text-[clamp(14px,1.1vw,18px)] text-oro2 hover:bg-[rgb(182_154_101/0.15)]">
      <FileText size={18} /> {id} · {evidenciaPorId(id)?.nombre}
    </button>
  );
}
/** Captura de WhatsApp (P-09) en formato de teléfono. */
function Captura({ abrir, className = "" }: { abrir: (id: string) => void; className?: string }) {
  return (
    <button onClick={() => abrir("P-09")} className={`overflow-hidden rounded-[28px] border-[6px] border-[#2a3a4f] shadow-[0_30px_60px_rgba(0,0,0,0.5)] ${className}`} title="Abrir P-09">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={CAPTURA} alt="Captura de WhatsApp: mensajes de Jonathan Ming a la inspectora (P-09)" className="h-full w-auto" />
    </button>
  );
}

const DIAPOSITIVAS: Diapositiva[] = [
  {
    titulo: "Portada",
    render: () => (
      <div className="relative h-full overflow-hidden">
        <div className="absolute inset-0 bg-[url(/img/campo-agave.jpg)] bg-cover bg-center [filter:saturate(.75)_brightness(.85)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10223a_0%,rgb(16_34_58/0.88)_45%,rgb(16_34_58/0.2)_100%)]" />
        <div className="relative flex h-full flex-col justify-center px-[7vw]">
          <div className="flex items-center gap-4"><Emblema size={64} /><Rotulo>{CASO.institucion.toUpperCase()}<br />{CASO.causa.toUpperCase()} · CARPETA {CASO.carpeta}</Rotulo></div>
          <div className="font-mono mt-10 inline-block self-start rounded border border-linea border-l-[3px] border-l-oro bg-[rgb(182_154_101/0.14)] px-4 py-1.5 text-[clamp(14px,1.2vw,20px)] text-oro2">CASO {CASO.caso.toUpperCase()}</div>
          <h1 className="font-serif mt-5 text-[clamp(64px,7.5vw,132px)] leading-none font-medium text-[#f6f2e9]">{CASO.nombre}</h1>
          <p className="font-serif mt-3 max-w-[50vw] text-[clamp(22px,2.2vw,38px)] text-[#dfe6ec] italic">{CASO.subtitulo}</p>
          <div className="my-8 h-0.5 w-24 bg-oro" />
          <div className="text-[clamp(16px,1.4vw,24px)] text-[#dce3ea]">{CASO.partes}</div>
        </div>
      </div>
    ),
  },
  {
    titulo: "Teoría del caso",
    render: () => (
      <div className="flex h-full flex-col justify-center px-[9vw]">
        <Rotulo>TEORÍA DEL CASO</Rotulo>
        <div className="relative mt-8 pl-16">
          <Quote size={56} className="absolute top-0 left-0 text-oro" />
          <p className="font-serif text-[clamp(32px,3.4vw,62px)] leading-snug text-[#f6f2e9] italic">{CASO.teoria}</p>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-[clamp(16px,1.35vw,23px)]">
          {["Intentó sobornar y amenazó a una servidora pública.", "Ordenó y pagó un certificado falso.", "Todo para sacar agave azul de México."].map((t, i) => (
            <div key={t} className="border-t-2 border-oro pt-3"><span className="font-mono text-oro2">PROBAREMOS {i + 1}</span><div className="mt-1">{t}</div></div>
          ))}
        </div>
      </div>
    ),
  },
  {
    titulo: "Los personajes",
    render: () => (
      <div className="flex h-full flex-col justify-center px-[7vw]">
        <Rotulo>SUJETOS Y ENTIDADES</Rotulo>
        <Titulo>Quién es quién</Titulo>
        <div className="mt-10 grid grid-cols-4 gap-4">
          {SUJETOS.filter((s) => ["S-01", "S-02", "S-03", "S-04", "S-05", "S-06", "S-07", "S-08"].includes(s.id)).map((s) => {
            const I = ICONO_SUJETO[s.tipo];
            const destacado = s.id === "S-01" ? "border-oro2 bg-[rgb(182_154_101/0.14)]" : s.rol.startsWith("Testigo") ? "border-[rgb(111_176_140/0.6)] bg-[rgb(111_176_140/0.1)]" : "border-linea2";
            return (
              <div key={s.id} className={`flex items-center gap-4 rounded-xl border p-4 ${destacado}`}>
                <I size={30} className="shrink-0 text-oro2" />
                <div><div className="text-[clamp(15px,1.25vw,21px)] leading-tight font-medium">{s.nombre}</div><div className="text-[clamp(12px,1vw,17px)] text-oro2">{s.rol}</div></div>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  ...ACONTECIMIENTOS_CLAVE.map<Diapositiva>((a, i) => ({
    titulo: a.titulo,
    render: (abrir) => {
      const foto = a.sitio ? FOTO[a.sitio] : undefined;
      const conCaptura = a.id === "AC-10";
      return (
        <div className="relative h-full overflow-hidden">
          {foto && <div className="absolute inset-y-0 right-0 w-[48%] bg-cover bg-center [filter:saturate(.7)_brightness(.8)]" style={{ backgroundImage: `url(${foto})` }} />}
          {foto && <div className="absolute inset-0 bg-[linear-gradient(90deg,#10223a_0%,#10223a_48%,rgb(16_34_58/0.35)_75%,rgb(16_34_58/0.15)_100%)]" />}
          {conCaptura && <div className="absolute inset-y-[6%] right-[7vw] flex"><Captura abrir={abrir} className="h-full" /></div>}
          <div className="relative flex h-full max-w-[60vw] flex-col justify-center px-[7vw]">
            <Rotulo>HECHO CLAVE {i + 1} DE {ACONTECIMIENTOS_CLAVE.length} · {a.fecha.toUpperCase()}{a.hora && ` · ${a.hora} H`}</Rotulo>
            <Titulo>{a.titulo}</Titulo>
            <div className="mt-4 flex items-center gap-3 text-[clamp(17px,1.5vw,26px)] text-suave">{a.bandera && <Bandera pais={a.bandera} className="!h-[20px] !w-[30px]" />}<MapPin size={22} /> {a.lugar}</div>
            <p className="mt-6 text-[clamp(20px,1.8vw,32px)] leading-relaxed text-[#e6ebf0]">{a.descripcion}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {a.evidencias.map((id) => <BotonPrueba key={id} id={id} abrir={abrir} />)}
            </div>
          </div>
        </div>
      );
    },
  })),
  {
    titulo: "Cargos",
    render: () => (
      <div className="flex h-full flex-col justify-center px-[7vw]">
        <Rotulo>LO QUE LA FISCALÍA DEMOSTRARÁ</Rotulo>
        <Titulo>Cargos y pruebas</Titulo>
        <div className="mt-8 grid gap-2.5">
          {PROPOSICIONES.map((p) => {
            const sol = SOLIDEZ[solidez(p).estado];
            return (
              <div key={p.id} className="grid grid-cols-[70px_1.1fr_1fr_280px_140px] items-center gap-5 rounded-lg border border-linea2 px-5 py-3 text-[clamp(14px,1.2vw,21px)]">
                <span className="font-mono text-oro2">{p.id}</span>
                <span className="font-medium">{p.cargo}</span>
                <span className="text-[0.85em] text-suave">{p.fundamento}</span>
                <span className="font-mono text-[0.78em] text-suave">{[...p.evidencias, ...p.testimonios].join(" · ")}</span>
                <Etiqueta clase={sol.clase}>{sol.texto}</Etiqueta>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  {
    titulo: "Las testigos",
    render: (abrir) => (
      <div className="flex h-full flex-col justify-center px-[7vw]">
        <Rotulo>TESTIGOS DE LA FISCALÍA</Rotulo>
        <Titulo>Las dos vivieron los hechos</Titulo>
        <div className="mt-10 grid grid-cols-2 gap-8">
          {TESTIMONIOS.map((t, i) => (
            <div key={t.id} className="rounded-xl border border-linea p-7">
              <div className="flex items-center gap-3"><Mic size={28} className="text-oro" /><span className="font-mono text-[clamp(13px,1.05vw,18px)] text-oro2">TESTIGO {i + 1} · {i === 0 ? "DECLARA PRIMERO" : "DECLARA AL FINAL"}</span></div>
              <div className="font-serif mt-3 text-[clamp(26px,2.4vw,42px)] leading-tight">{t.testigo}</div>
              <div className="text-[clamp(14px,1.1vw,19px)] text-suave">{t.calidad.split("·")[1]}</div>
              <p className="mt-4 text-[clamp(17px,1.4vw,25px)] leading-relaxed text-[#e6ebf0] italic">{t.resumen}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(t.pruebas ?? []).slice(0, 4).map((id) => (
                  <button key={id} onClick={() => abrir(id)} className="font-mono rounded-full border border-oro px-3 py-1 text-[clamp(13px,1vw,17px)] text-oro2 hover:bg-[rgb(182_154_101/0.15)]">{id}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    titulo: "Pruebas",
    render: (abrir) => (
      <div className="flex h-full flex-col justify-center px-[6vw]">
        <Rotulo>ACERVO PROBATORIO</Rotulo>
        <Titulo>{EVIDENCIAS.length} pruebas de la Fiscalía</Titulo>
        <div className="mt-8 grid grid-cols-7 gap-3">
          {EVIDENCIAS.map((e) => (
            <button key={e.id} onClick={() => abrir(e.id)} className={`rounded-lg border p-3 text-left hover:border-oro2 hover:bg-[rgb(182_154_101/0.08)] ${e.destacada ? "border-oro" : "border-linea2"}`}>
              <div className="font-mono text-[clamp(13px,1vw,17px)] text-oro2">{e.id}</div>
              <div className="mt-1 text-[clamp(12px,0.95vw,16px)] leading-snug">{e.nombre}</div>
            </button>
          ))}
        </div>
      </div>
    ),
  },
  {
    titulo: "Clausura",
    render: (abrir) => (
      <div className="relative grid h-full grid-cols-[1fr_auto] items-center gap-[5vw] px-[7vw] py-[5vh]">
        <div>
          <Rotulo>ALEGATO DE CLAUSURA</Rotulo>
          <p className="font-serif mt-6 text-[clamp(34px,3.6vw,66px)] leading-tight text-[#f6f2e9]">«Si no colaboras, esto se va a poner peor para ti.»</p>
          <p className="mt-2 text-[clamp(15px,1.2vw,20px)] text-suave">Jonathan Ming a la inspectora · 5 ago 2026, 21:47 h · P-09</p>
          <p className="font-serif mt-8 text-[clamp(26px,2.6vw,46px)] leading-tight text-oro2">«Do it the other way… Approved. Call it consulting.»</p>
          <p className="mt-2 text-[clamp(15px,1.2vw,20px)] text-suave">Jonathan Ming a Héctor Ruvalcaba · 5 ago 2026, 21:58–22:06 h · P-11</p>
          <div className="my-8 h-0.5 w-24 bg-oro" />
          <p className="font-serif text-[clamp(20px,1.8vw,32px)] leading-snug text-[#e6ebf0] italic">{CASO.teoria}</p>
          <div className="mt-6 text-[clamp(13px,1vw,17px)] tracking-[0.14em] text-oro2">JUSTICIA • INVESTIGACIÓN • VERDAD</div>
        </div>
        <Captura abrir={abrir} className="h-[82vh]" />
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
        <span className="truncate text-suave">· {CASO.causa} · {d.titulo}</span>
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
          <div className="grid grid-cols-5 gap-3 xl:grid-cols-7">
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
