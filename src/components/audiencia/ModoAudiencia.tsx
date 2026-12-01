"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, X, LayoutGrid, Timer, RotateCcw, MonitorOff } from "lucide-react";
import {
  ACONTECIMIENTOS_CLAVE, CASO, EVIDENCIAS, LUGARES, PROPOSICIONES, TESTIMONIOS, evidenciaPorId, testimonioPorId, type Evidencia,
} from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";
import { LogoFGR } from "@/components/LogoFGR";
import { TableroCaso } from "@/components/audiencia/TableroCaso";

const MapaRuta = dynamic(() => import("@/components/dashboard/MapaRuta").then((m) => m.MapaRuta), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-items-center text-[#555]">Cargando mapa…</div>,
});

type FaseId = "apertura" | "pruebas" | "clausura";
type Pantalla = { titulo: string; render: (abrir: (id: string) => void) => React.ReactNode };
type Fase = { id: FaseId; nombre: string; cuando: string; pantallas: Pantalla[] };

const CAPTURA = "/evidencias/P-09-captura.png";

// ── Orden de desahogo: primero lo que incorpora cada testigo, luego el resto ──
const GRUPOS_PRUEBA: { titulo: string; detalle: string; pruebas: Evidencia[] }[] = (() => {
  const usadas = new Set<string>();
  const grupos = TESTIMONIOS.map((t, i) => {
    const pruebas = (t.pruebas ?? []).filter((id) => !usadas.has(id)).map((id) => evidenciaPorId(id)!).filter(Boolean);
    pruebas.forEach((e) => usadas.add(e.id));
    return { titulo: `Testigo ${i + 1}: ${t.testigo}`, detalle: "Pruebas que reconoce en su declaración", pruebas };
  });
  grupos.push({ titulo: "Documentales y periciales", detalle: "Se incorporan por lectura o por su perito", pruebas: EVIDENCIAS.filter((e) => !usadas.has(e.id)) });
  return grupos;
})();
const ORDEN_PRUEBAS = GRUPOS_PRUEBA.flatMap((g) => g.pruebas);

// ─────────────────────────────── Piezas comunes ───────────────────────────────

/** Hoja con membrete: logo a la izquierda, datos de la causa a la derecha. */
function Lamina({ fase, children }: { fase: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col px-[6vw] pt-[3.5vh] pb-[7vh]">
      <header className="flex items-center justify-between border-b-2 border-[#111] pb-3">
        <LogoFGR alto="8.5vh" />
        <div className="text-right text-[clamp(12px,1vw,17px)] leading-snug tracking-[0.06em] uppercase">
          <div className="font-bold">Ministerio Público de la Federación</div>
          <div>{CASO.causa} · Carpeta {CASO.carpeta}</div>
          <div className="italic normal-case">{fase}</div>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}
function Titulo({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-[3.5vh] text-center">
      <h2 className="text-[clamp(24px,2.3vw,40px)] leading-tight font-bold tracking-[0.06em] uppercase">{children}</h2>
      {sub && <p className="mt-1 text-[clamp(15px,1.2vw,20px)] text-[#444] italic">{sub}</p>}
    </div>
  );
}
function Caratula({ acto, nota }: { acto: string; nota: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-[8vw] pb-[5vh] text-center">
      <LogoFGR alto="17vh" />
      <div className="mt-[4vh] text-[clamp(14px,1.15vw,20px)] tracking-[0.12em] uppercase">Tribunal de Enjuiciamiento · Audiencia de juicio oral</div>
      <div className="mt-1 text-[clamp(14px,1.15vw,20px)] tracking-[0.08em]">{CASO.causa.toUpperCase()} · CARPETA DE INVESTIGACIÓN {CASO.carpeta}</div>
      <div className="my-[4vh] h-px w-[min(560px,50vw)] bg-[#111]" />
      <div className="text-[clamp(26px,2.5vw,44px)] font-bold uppercase">Ministerio Público de la Federación</div>
      <div className="my-1 text-[clamp(18px,1.6vw,28px)] italic">contra</div>
      <div className="text-[clamp(26px,2.5vw,44px)] font-bold uppercase">{CASO.acusado}</div>
      <div className="my-[4vh] h-px w-[min(560px,50vw)] bg-[#111]" />
      <div className="text-[clamp(20px,1.8vw,32px)] font-bold tracking-[0.14em] uppercase">{acto}</div>
      <p className="mt-2 max-w-[62vw] text-[clamp(14px,1.15vw,20px)] text-[#333] italic">{nota}</p>
    </div>
  );
}

// ─────────────────────────────── Fases ───────────────────────────────

const FASES: Fase[] = [
  {
    id: "apertura",
    nombre: "Alegato de apertura",
    cuando: "Al inicio, cuando el juez concede la palabra a la Fiscalía. No muestra pruebas: todavía no se han desahogado.",
    pantallas: [
      { titulo: "Carátula", render: () => <Caratula acto="Alegato de apertura" nota={`Delitos imputados: ${PROPOSICIONES.filter((p) => p.id !== "C-7").map((p) => p.cargo.split(" (")[0].toLowerCase()).join(", ")}.`} /> },
      {
        titulo: "Hechos",
        render: () => (
          <Lamina fase="Alegato de apertura">
            <Titulo sub="Hechos que esta Representación Social acreditará, en orden cronológico">Relación de hechos</Titulo>
            <table className="tabla-oficial text-[clamp(14px,1.15vw,20px)]">
              <thead><tr><th className="w-[4%]">N.º</th><th className="w-[17%]">Fecha y hora</th><th className="w-[25%]">Lugar</th><th>Hecho</th></tr></thead>
              <tbody>
                {ACONTECIMIENTOS_CLAVE.map((a, i) => (
                  <tr key={a.id}>
                    <td className="text-center">{i + 1}</td>
                    <td>{a.fecha}{a.hora && `, ${a.hora} h`}</td>
                    <td>{a.lugar}</td>
                    <td>{a.titulo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Lamina>
        ),
      },
      {
        titulo: "Ruta",
        render: () => (
          <Lamina fase="Alegato de apertura">
            <Titulo sub="Del predio en Arandas, Jalisco, al puerto de Qinzhou, China">Ruta de la mercancía</Titulo>
            <div className="grid min-h-0 flex-1 grid-cols-[1fr_minmax(250px,24vw)] gap-[2vw]">
              <div className="relative overflow-hidden border border-[#111]"><MapaRuta activo={null} onSeleccionar={() => {}} /></div>
              <table className="tabla-oficial self-center text-[clamp(13px,1.05vw,18px)]">
                <thead><tr><th>Lugar</th></tr></thead>
                <tbody>{Object.values(LUGARES).map((l) => <tr key={l.nombre}><td><b>{l.nombre}</b><br /><span className="text-[#444]">{l.detalle}</span></td></tr>)}</tbody>
              </table>
            </div>
          </Lamina>
        ),
      },
      {
        titulo: "Lo que se acreditará",
        render: () => (
          <Lamina fase="Alegato de apertura">
            <Titulo sub={`Medios de prueba ofrecidos: ${TESTIMONIOS.length} testimoniales y ${EVIDENCIAS.length} documentales y periciales`}>Delitos que se acreditarán</Titulo>
            <table className="tabla-oficial text-[clamp(14px,1.2vw,21px)]">
              <thead><tr><th className="w-[7%]">Clave</th><th>Delito</th><th className="w-[38%]">Fundamento</th></tr></thead>
              <tbody>
                {PROPOSICIONES.map((p) => <tr key={p.id}><td className="text-center">{p.id}</td><td>{p.cargo}</td><td>{p.fundamento}</td></tr>)}
              </tbody>
            </table>
          </Lamina>
        ),
      },
    ],
  },
  {
    id: "pruebas",
    nombre: "Desahogo de pruebas",
    cuando: "Mientras declaran las testigos: se exhibe cada prueba en el momento en que la reconocen.",
    pantallas: [
      { titulo: "En espera", render: () => <Caratula acto="Desahogo de pruebas" nota="Las pruebas se exhiben al tribunal conforme las incorpora cada testigo." /> },
      {
        titulo: "Registro de pruebas",
        render: (abrir) => (
          <Lamina fase="Desahogo de pruebas">
            <Titulo sub="Seleccione la prueba que se exhibe al tribunal">Registro de pruebas de la Fiscalía</Titulo>
            <div className="grid grid-cols-3 items-start gap-[2vw]">
              {GRUPOS_PRUEBA.map((g) => (
                <table key={g.titulo} className="tabla-oficial text-[clamp(12px,0.95vw,16px)]">
                  <thead><tr><th colSpan={2}>{g.titulo}<div className="font-normal normal-case tracking-normal italic">{g.detalle}</div></th></tr></thead>
                  <tbody>
                    {g.pruebas.map((e) => (
                      <tr key={e.id} onClick={() => abrir(e.id)} className="cursor-pointer hover:bg-[#f1f1ee]">
                        <td className="w-[4.6em] font-bold whitespace-nowrap"><button onClick={() => abrir(e.id)} className="underline underline-offset-2" aria-label={`Exhibir ${e.id}`}>{e.id}</button></td>
                        <td>{e.nombre}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
          </Lamina>
        ),
      },
    ],
  },
  {
    id: "clausura",
    nombre: "Alegato de clausura",
    cuando: "Al final, después de todas las pruebas. Aquí ya se puede citar lo que quedó probado.",
    pantallas: [
      { titulo: "Carátula", render: () => <Caratula acto="Alegato de clausura" nota="Hechos acreditados con las pruebas desahogadas en esta audiencia." /> },
      {
        titulo: "Hechos acreditados",
        render: () => (
          <Lamina fase="Alegato de clausura">
            <Titulo sub="Cada delito, con las pruebas desahogadas que lo acreditan">Hechos acreditados</Titulo>
            <table className="tabla-oficial text-[clamp(13px,1.05vw,18px)]">
              <thead><tr><th className="w-[6%]">Clave</th><th className="w-[36%]">Delito y fundamento</th><th>Pruebas desahogadas</th></tr></thead>
              <tbody>
                {PROPOSICIONES.map((p) => (
                  <tr key={p.id}>
                    <td className="text-center">{p.id}</td>
                    <td><b>{p.cargo}</b><br /><span className="text-[#444]">{p.fundamento}</span></td>
                    <td>
                      {p.evidencias.join(", ")}
                      {p.testimonios.length > 0 && <span className="text-[#444]">; testimonio de {p.testimonios.map((t) => testimonioPorId(t)?.testigo).join(" y ")}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Lamina>
        ),
      },
      {
        titulo: "Prueba central",
        render: (abrir) => (
          <Lamina fase="Alegato de clausura">
            <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto] items-center gap-[4vw]">
              <div>
                <div className="text-[clamp(14px,1.1vw,19px)] font-bold tracking-[0.06em] uppercase">Prueba P-09 · Desahogada con el testimonio de Silvana Madrigal</div>
                <blockquote className="mt-6 border-l-4 border-[#111] pl-6">
                  <p className="text-[clamp(26px,2.5vw,46px)] leading-tight">«Si no colaboras, esto se va a poner peor para ti.»</p>
                  <footer className="mt-2 text-[clamp(14px,1.1vw,19px)] text-[#444] italic">{CASO.acusado} a la inspectora, 5 de agosto de 2026, 21:47 h (P-09)</footer>
                </blockquote>
                <blockquote className="mt-8 border-l-4 border-[#999] pl-6">
                  <p className="text-[clamp(22px,2vw,36px)] leading-tight">«Do it the other way… Approved. Call it consulting.»</p>
                  <footer className="mt-2 text-[clamp(14px,1.1vw,19px)] text-[#444] italic">{CASO.acusado} a Héctor Ruvalcaba, 5 de agosto de 2026, 21:58–22:06 h (P-11)</footer>
                </blockquote>
              </div>
              <button onClick={() => abrir("P-09")} title="Exhibir P-09" className="h-[64vh] border border-[#111] p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={CAPTURA} alt="Captura de WhatsApp: mensajes de Jonathan Ming a la inspectora (P-09)" className="h-full w-auto" />
              </button>
            </div>
          </Lamina>
        ),
      },
      {
        titulo: "Tablero del caso",
        render: (abrir) => (
          <Lamina fase="Alegato de clausura">
            <div className="mb-[1.5vh] text-center">
              <h2 className="text-[clamp(22px,2vw,36px)] leading-tight font-bold tracking-[0.06em] uppercase">Tablero del caso</h2>
              <p className="text-[clamp(15px,1.25vw,22px)] italic">«Nunca tocó el agave, pero cada paso lo ordenó y lo pagó él.»</p>
            </div>
            <TableroCaso abrir={abrir} />
          </Lamina>
        ),
      },
      {
        titulo: "Petición",
        render: () => (
          <Lamina fase="Alegato de clausura">
            <Titulo>Petición</Titulo>
            <p className="mx-auto max-w-[70vw] text-justify text-[clamp(22px,2.1vw,38px)] leading-snug">{CASO.peticion}</p>
            <p className="mx-auto mt-[4vh] max-w-[70vw] text-[clamp(17px,1.4vw,24px)] font-bold">
              Por lo anteriormente expuesto, esta Representación Social solicita respetuosamente se dicte sentencia condenatoria.
            </p>
          </Lamina>
        ),
      },
    ],
  },
];

// ─────────────────────────────── Control ───────────────────────────────

function useCronometro() {
  const [inicio, setInicio] = useState(() => Date.now());
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((ahora - inicio) / 1000));
  const reiniciar = useCallback(() => { setInicio(Date.now()); setAhora(Date.now()); }, []);
  return { texto: `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`, reiniciar };
}

function Seleccion({ elegir }: { elegir: (f: FaseId) => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-[7vw]">
      <LogoFGR alto="11vh" />
      <div className="mt-6 text-[14px] tracking-[0.12em] uppercase">{CASO.causa} · Modo audiencia</div>
      <h1 className="mt-1 text-[clamp(28px,2.6vw,44px)] font-bold">¿Qué parte del juicio va a presentar?</h1>
      <div className="mt-8 grid w-full max-w-6xl grid-cols-3 gap-6">
        {FASES.map((f, i) => (
          <button key={f.id} onClick={() => elegir(f.id)} className="border border-[#111] p-6 text-left hover:bg-[#f1f1ee]">
            <div className="text-[13px] tracking-[0.08em] uppercase">{i + 1}. · {f.pantallas.length} pantallas</div>
            <div className="mt-1 text-[26px] leading-tight font-bold">{f.nombre}</div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#333]">{f.cuando}</p>
            <ul className="mt-3 text-[14.5px] text-[#333]">{f.pantallas.map((p) => <li key={p.titulo}>— {p.titulo}</li>)}</ul>
          </button>
        ))}
      </div>
      <p className="mt-7 max-w-4xl text-center text-[14.5px] text-[#444]">
        Mientras hablan la Defensa o sus testigos, pulse <b>B</b> para dejar la pantalla en negro. Atajos: ← → avanzar · F pantalla completa · G índice · Esc volver.
      </p>
    </div>
  );
}

const BOTON_BARRA = "grid h-8 w-8 place-items-center rounded border border-[#c9c9c4] text-[#333] hover:border-[#111] disabled:opacity-30";

export function ModoAudiencia() {
  const router = useRouter();
  const [hash, setHash] = useHash();
  const m = /^(apertura|pruebas|clausura)-(\d+)$/.exec(hash);
  const fase = m ? FASES.find((f) => f.id === m[1])! : null;
  const total = fase?.pantallas.length ?? 0;
  const n = fase && m ? Math.min(Math.max(parseInt(m[2], 10) - 1, 0), total - 1) : 0;
  const [indice, setIndice] = useState(false);
  const [negro, setNegro] = useState(false);
  const [completa, setCompleta] = useState(false);
  const [evAbierta, setEvAbierta] = useState<string | null>(null);
  const { texto: tiempo, reiniciar } = useCronometro();

  const ir = useCallback((i: number) => { if (fase) setHash(`${fase.id}-${Math.min(Math.max(i, 0), fase.pantallas.length - 1) + 1}`); }, [fase, setHash]);
  const elegir = useCallback((f: FaseId) => { setHash(`${f}-1`); reiniciar(); }, [setHash, reiniciar]);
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
      const k = e.key.toLowerCase();
      if (k === "b") { setNegro((v) => !v); return; }
      if (k === "f") alternarCompleta();
      if (e.key === "Escape" && !document.fullscreenElement) {
        if (negro) setNegro(false);
        else if (indice) setIndice(false);
        else if (fase) setHash("");
        else salir();
      }
      if (!fase || negro) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); ir(n + 1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) ir(n - 1);
      if (e.key === "Home") ir(0);
      if (e.key === "End") ir(total - 1);
      if (k === "g") setIndice((v) => !v);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [n, total, fase, ir, salir, indice, negro, evAbierta, setHash]);

  const ev = evAbierta ? evidenciaPorId(evAbierta) : null;
  const p = fase?.pantallas[n];

  return (
    <div className="hoja fixed inset-0 z-[1800] flex flex-col">
      <div className="relative min-h-0 flex-1">
        {fase && p ? p.render(setEvAbierta) : <Seleccion elegir={elegir} />}
        {fase && p && (
          <div className="pointer-events-none absolute inset-x-[6vw] bottom-[2.5vh] flex justify-between border-t border-[#111] pt-1.5 text-[clamp(11px,0.9vw,15px)] text-[#333]">
            <span>{CASO.causa} · {fase.nombre}</span>
            <span>Foja {n + 1} de {total}</span>
          </div>
        )}
        {negro && (
          <button onClick={() => setNegro(false)} className="absolute inset-0 z-20 cursor-default bg-black" aria-label="Pantalla en negro. Pulse B para volver." />
        )}
      </div>

      {/* Barra de control (solo para quien opera la computadora) */}
      <div className="relative flex items-center gap-3 border-t border-[#c9c9c4] bg-[#efefec] px-5 py-2 font-sans text-[13px] text-[#333]">
        <span className="truncate">{fase ? `${fase.nombre} · ${p?.titulo}` : "Elegir fase"}</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono flex items-center gap-1.5" title="Tiempo de exposición"><Timer size={15} /> {tiempo}</span>
          <button onClick={reiniciar} className="grid h-8 w-8 place-items-center rounded hover:bg-[#e2e2de]" aria-label="Reiniciar cronómetro" title="Reiniciar cronómetro"><RotateCcw size={15} /></button>
          {fase && (
            <>
              <button onClick={() => ir(n - 1)} disabled={n === 0} className={BOTON_BARRA} aria-label="Pantalla anterior"><ChevronLeft size={17} /></button>
              <span className="font-mono w-12 text-center">{n + 1} / {total}</span>
              <button onClick={() => ir(n + 1)} disabled={n === total - 1} className={BOTON_BARRA} aria-label="Pantalla siguiente"><ChevronRight size={17} /></button>
              <button onClick={() => setIndice((v) => !v)} className={`${BOTON_BARRA} ${indice ? "bg-[#ddd]" : ""}`} aria-label="Índice (G)" title="Índice (G)"><LayoutGrid size={16} /></button>
            </>
          )}
          <button onClick={() => setNegro((v) => !v)} className={`${BOTON_BARRA} ${negro ? "bg-[#ddd]" : ""}`} aria-label="Pantalla en negro (B)" title="Pantalla en negro (B)"><MonitorOff size={16} /></button>
          <button onClick={alternarCompleta} className={BOTON_BARRA} aria-label="Pantalla completa (F)" title="Pantalla completa (F)">{completa ? <Minimize size={16} /> : <Maximize size={16} />}</button>
          <button onClick={() => (fase ? setHash("") : salir())} className={BOTON_BARRA} aria-label={fase ? "Volver a elegir fase" : "Salir del modo audiencia"} title={fase ? "Volver a elegir fase" : "Salir"}><X size={17} /></button>
        </div>
      </div>

      {indice && fase && (
        <div className="absolute inset-x-0 bottom-[49px] z-10 border-t border-[#c9c9c4] bg-[#f7f7f5] p-4 font-sans">
          <div className="flex flex-wrap gap-2.5">
            {fase.pantallas.map((x, i) => (
              <button key={x.titulo} onClick={() => { ir(i); setIndice(false); }} className={`min-w-[160px] rounded border px-3 py-2.5 text-left text-[13px] ${i === n ? "border-[#111] bg-[#e6e6e2]" : "border-[#c9c9c4] hover:border-[#111]"}`}>
                <span className="block font-semibold">{String(i + 1).padStart(2, "0")}</span>{x.titulo}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2">
              {FASES.filter((f) => f.id !== fase.id).map((f) => (
                <button key={f.id} onClick={() => { elegir(f.id); setIndice(false); }} className="rounded border border-[#c9c9c4] px-3 py-2 text-[13px] hover:border-[#111]">Ir a {f.nombre.toLowerCase()}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {ev && <VisorEvidencia evidencia={ev} lista={ORDEN_PRUEBAS} cambiar={setEvAbierta} cerrar={() => setEvAbierta(null)} sala />}
    </div>
  );
}
