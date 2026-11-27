"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, X, LayoutGrid, Timer, RotateCcw, MonitorOff, FileText } from "lucide-react";
import {
  ACONTECIMIENTOS_CLAVE, CASO, EVIDENCIAS, LUGARES, PROPOSICIONES, TESTIMONIOS, evidenciaPorId, testimonioPorId, type Evidencia,
} from "@/data/caso";
import { useHash } from "@/lib/useHash";
import { Bandera } from "@/components/Bandera";
import { VisorEvidencia } from "@/components/visor/VisorEvidencia";

const MapaRuta = dynamic(() => import("@/components/dashboard/MapaRuta").then((m) => m.MapaRuta), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-items-center text-suave">Cargando mapa…</div>,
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
    return { titulo: `Testigo ${i + 1} · ${t.testigo}`, detalle: "Pruebas que reconoce durante su declaración", pruebas };
  });
  grupos.push({ titulo: "Documentales y periciales", detalle: "Se incorporan por lectura o por su perito", pruebas: EVIDENCIAS.filter((e) => !usadas.has(e.id)) });
  return grupos;
})();
const ORDEN_PRUEBAS = GRUPOS_PRUEBA.flatMap((g) => g.pruebas);

// ─────────────────────────────── Piezas comunes ───────────────────────────────

function Lamina({ fase, children }: { fase: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col px-[6vw] pt-[4.5vh] pb-[4vh]">
      <div className="flex items-end justify-between border-b border-oro pb-2.5 font-mono text-[clamp(12px,0.95vw,16px)] tracking-[0.14em]">
        <span className="text-oro2">MINISTERIO PÚBLICO DE LA FEDERACIÓN</span>
        <span className="text-suave">{CASO.causa.toUpperCase()} · {fase.toUpperCase()}</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}
function Titulo({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-[4vh]">
      <h2 className="font-serif text-[clamp(34px,3.4vw,58px)] leading-tight font-medium text-[#f3efe6]">{children}</h2>
      {sub && <p className="mt-1 text-[clamp(15px,1.25vw,21px)] text-suave">{sub}</p>}
    </div>
  );
}
function Caratula({ acto, nota }: { acto: string; nota: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-[8vw] text-center">
      <div className="font-mono text-[clamp(13px,1.05vw,18px)] tracking-[0.2em] text-suave">TRIBUNAL DE ENJUICIAMIENTO · AUDIENCIA DE JUICIO ORAL</div>
      <div className="font-mono mt-3 text-[clamp(14px,1.15vw,20px)] tracking-[0.12em] text-oro2">{CASO.causa.toUpperCase()} · CARPETA {CASO.carpeta}</div>
      <div className="my-[5vh] h-px w-[min(520px,50vw)] bg-oro" />
      <div className="font-serif text-[clamp(30px,3vw,52px)] leading-tight text-[#f3efe6]">Ministerio Público de la Federación</div>
      <div className="font-serif my-2 text-[clamp(20px,1.8vw,30px)] text-suave italic">contra</div>
      <div className="font-serif text-[clamp(30px,3vw,52px)] leading-tight text-[#f3efe6]">{CASO.acusado}</div>
      <div className="my-[5vh] h-px w-[min(520px,50vw)] bg-oro" />
      <div className="text-[clamp(20px,1.9vw,32px)] font-medium tracking-[0.18em] text-oro2">{acto.toUpperCase()}</div>
      <p className="mt-3 max-w-[60vw] text-[clamp(14px,1.15vw,19px)] text-suave">{nota}</p>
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
            <Titulo sub="Lo que la Fiscalía acreditará en este juicio, en orden cronológico">Los hechos</Titulo>
            <ol className="relative grid grid-cols-7 gap-[1.4vw]">
              <div className="absolute top-[7px] right-0 left-0 h-px bg-linea" />
              {ACONTECIMIENTOS_CLAVE.map((a) => (
                <li key={a.id} className="relative pt-7">
                  <span className="absolute top-0 left-0 h-[15px] w-[15px] rounded-full border-2 border-oro bg-tinta" />
                  <div className="font-mono text-[clamp(13px,1vw,17px)] text-oro2">{a.fecha}{a.hora && ` · ${a.hora}`}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-[clamp(12px,0.9vw,15px)] text-suave">{a.bandera && <Bandera pais={a.bandera} />}{a.lugar}</div>
                  <div className="mt-3 text-[clamp(15px,1.2vw,21px)] leading-snug font-medium text-[#eef1f4]">{a.titulo}</div>
                </li>
              ))}
            </ol>
          </Lamina>
        ),
      },
      {
        titulo: "Ruta",
        render: () => (
          <Lamina fase="Alegato de apertura">
            <Titulo sub="Del campo en Jalisco al puerto de Qinzhou; las órdenes, desde Shenzhen">La ruta del agave</Titulo>
            <div className="grid min-h-0 flex-1 grid-cols-[1fr_minmax(260px,24vw)] gap-[2vw]">
              <div className="relative overflow-hidden rounded-lg border border-linea2"><MapaRuta activo={null} onSeleccionar={() => {}} /></div>
              <ul className="grid content-center gap-4">
                {Object.values(LUGARES).map((l) => (
                  <li key={l.nombre} className="border-l-2 border-oro pl-4">
                    <div className="text-[clamp(16px,1.3vw,22px)] font-medium">{l.nombre}</div>
                    <div className="text-[clamp(13px,1vw,17px)] text-suave">{l.detalle}</div>
                  </li>
                ))}
              </ul>
            </div>
          </Lamina>
        ),
      },
      {
        titulo: "Lo que se acreditará",
        render: () => (
          <Lamina fase="Alegato de apertura">
            <Titulo sub={`Medios de prueba: ${TESTIMONIOS.length} testimonios y ${EVIDENCIAS.length} pruebas documentales y periciales`}>Lo que esta Representación Social acreditará</Titulo>
            <table className="w-full text-left text-[clamp(15px,1.25vw,22px)]">
              <tbody>
                {PROPOSICIONES.map((p) => (
                  <tr key={p.id} className="border-t border-linea2">
                    <td className="font-mono w-[6vw] py-[1.3vh] text-oro2">{p.id}</td>
                    <td className="pr-6 font-medium">{p.cargo}</td>
                    <td className="text-[0.85em] text-suave">{p.fundamento}</td>
                  </tr>
                ))}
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
      { titulo: "En espera", render: () => <Caratula acto="Desahogo de pruebas" nota="Las pruebas se exhiben conforme las incorpora cada testigo." /> },
      {
        titulo: "Registro de pruebas",
        render: (abrir) => (
          <Lamina fase="Desahogo de pruebas">
            <Titulo sub="Seleccione la prueba que se exhibe al tribunal">Registro de pruebas de la Fiscalía</Titulo>
            <div className="grid grid-cols-3 gap-[2.2vw]">
              {GRUPOS_PRUEBA.map((g) => (
                <section key={g.titulo}>
                  <h3 className="border-b border-oro pb-1.5 text-[clamp(15px,1.2vw,21px)] font-medium">{g.titulo}</h3>
                  <p className="mt-1 mb-2 text-[clamp(12px,0.9vw,15px)] text-suave">{g.detalle}</p>
                  <ul>
                    {g.pruebas.map((e) => (
                      <li key={e.id}>
                        <button onClick={() => abrir(e.id)} className="flex w-full items-baseline gap-3 border-b border-linea2 py-[0.9vh] text-left text-[clamp(13px,1vw,17px)] hover:bg-[rgb(182_154_101/0.08)]">
                          <span className="font-mono w-[3.6em] shrink-0 text-oro2">{e.id}</span>
                          <span className="leading-snug">{e.nombre}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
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
            <Titulo sub="Cada cargo, con las pruebas desahogadas que lo acreditan">Hechos acreditados</Titulo>
            <table className="w-full text-left text-[clamp(14px,1.15vw,20px)]">
              <tbody>
                {PROPOSICIONES.map((p) => (
                  <tr key={p.id} className="border-t border-linea2 align-top">
                    <td className="font-mono w-[5vw] py-[1.2vh] text-oro2">{p.id}</td>
                    <td className="w-[30vw] py-[1.2vh] pr-6"><div className="font-medium">{p.cargo}</div><div className="text-[0.8em] text-suave">{p.fundamento}</div></td>
                    <td className="py-[1.2vh]">
                      <span className="font-mono text-[0.85em] text-[#dce3ea]">{p.evidencias.join(" · ")}</span>
                      {p.testimonios.length > 0 && <span className="block text-[0.8em] text-suave">Testimonio de {p.testimonios.map((t) => testimonioPorId(t)?.testigo).join(" y ")}</span>}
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
            <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto] items-center gap-[5vw]">
              <div>
                <div className="font-mono text-[clamp(13px,1vw,17px)] tracking-[0.14em] text-oro2">PRUEBA P-09 · DESAHOGADA CON EL TESTIMONIO DE SILVANA MADRIGAL</div>
                <blockquote className="mt-6 border-l-2 border-oro pl-6">
                  <p className="font-serif text-[clamp(28px,2.8vw,50px)] leading-tight text-[#f3efe6]">«Si no colaboras, esto se va a poner peor para ti.»</p>
                  <footer className="mt-2 text-[clamp(14px,1.1vw,19px)] text-suave">{CASO.acusado} a la inspectora · 5 ago 2026, 21:47 h · P-09</footer>
                </blockquote>
                <blockquote className="mt-8 border-l-2 border-linea pl-6">
                  <p className="font-serif text-[clamp(22px,2.1vw,38px)] leading-tight text-[#e6ebf0]">«Do it the other way… Approved. Call it consulting.»</p>
                  <footer className="mt-2 text-[clamp(14px,1.1vw,19px)] text-suave">{CASO.acusado} a Héctor Ruvalcaba · 5 ago 2026, 21:58–22:06 h · P-11</footer>
                </blockquote>
              </div>
              <button onClick={() => abrir("P-09")} title="Exhibir P-09" className="h-[68vh] overflow-hidden rounded-[22px] border-[5px] border-[#2a3a4f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={CAPTURA} alt="Captura de WhatsApp: mensajes de Jonathan Ming a la inspectora (P-09)" className="h-full w-auto" />
              </button>
            </div>
          </Lamina>
        ),
      },
      {
        titulo: "Petición",
        render: () => (
          <Lamina fase="Alegato de clausura">
            <Titulo>Petición de la Fiscalía</Titulo>
            <p className="font-serif max-w-[72vw] text-[clamp(24px,2.3vw,42px)] leading-snug text-[#f3efe6]">{CASO.peticion}</p>
            <p className="mt-[5vh] text-[clamp(16px,1.3vw,22px)] text-oro2">Por lo anterior, esta Representación Social solicita se dicte sentencia condenatoria.</p>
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
      <div className="font-mono text-[13px] tracking-[0.2em] text-oro2">{CASO.causa.toUpperCase()} · MODO AUDIENCIA</div>
      <h1 className="font-serif mt-2 text-[clamp(36px,3.6vw,60px)] font-medium">¿Qué parte del juicio va a presentar?</h1>
      <div className="mt-10 grid w-full max-w-6xl grid-cols-3 gap-6">
        {FASES.map((f, i) => (
          <button key={f.id} onClick={() => elegir(f.id)} className="rounded-xl border border-linea2 p-6 text-left hover:border-oro hover:bg-[rgb(182_154_101/0.06)]">
            <div className="font-mono text-[13px] text-oro2">{String(i + 1).padStart(2, "0")} · {f.pantallas.length} PANTALLAS</div>
            <div className="font-serif mt-2 text-[28px] leading-tight">{f.nombre}</div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-suave">{f.cuando}</p>
            <ul className="mt-4 grid gap-1 text-[13.5px] text-[#dce3ea]">{f.pantallas.map((p) => <li key={p.titulo}>· {p.titulo}</li>)}</ul>
          </button>
        ))}
      </div>
      <p className="mt-8 max-w-4xl text-center text-[14px] text-suave">
        Mientras hablan la Defensa o sus testigos, pulse <b className="text-texto">B</b> para dejar la pantalla en negro. Atajos: ← → avanzar · F pantalla completa · G índice · Esc volver.
      </p>
    </div>
  );
}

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
    <div className="fixed inset-0 z-[1800] flex flex-col bg-tinta">
      <div className="relative min-h-0 flex-1">
        {fase && p ? p.render(setEvAbierta) : <Seleccion elegir={elegir} />}
        {negro && (
          <button onClick={() => setNegro(false)} className="absolute inset-0 z-20 cursor-default bg-black" aria-label="Pantalla en negro. Pulse B para volver." />
        )}
      </div>

      {/* Barra de control */}
      <div className="relative flex items-center gap-3 border-t border-linea bg-[rgb(9_20_34/0.92)] px-5 py-2.5 text-[13px]">
        {fase && <div className="absolute inset-x-0 top-0 h-[2px] bg-white/10"><div className="h-full bg-oro2" style={{ width: `${((n + 1) / total) * 100}%` }} /></div>}
        <span className="text-[11px] font-semibold tracking-[0.12em] text-oro2">MATERIAL FICTICIO — SIMULACIÓN ACADÉMICA</span>
        <span className="truncate text-suave">· {CASO.causa}{fase && ` · ${fase.nombre} · ${p?.titulo}`}</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono flex items-center gap-1.5 text-suave" title="Tiempo de exposición"><Timer size={15} /> {tiempo}</span>
          <button onClick={reiniciar} className="grid h-8 w-8 place-items-center rounded text-suave hover:text-white" aria-label="Reiniciar cronómetro" title="Reiniciar cronómetro"><RotateCcw size={15} /></button>
          {fase && (
            <>
              <button onClick={() => ir(n - 1)} disabled={n === 0} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro disabled:opacity-30" aria-label="Pantalla anterior"><ChevronLeft size={17} /></button>
              <span className="font-mono w-12 text-center">{n + 1} / {total}</span>
              <button onClick={() => ir(n + 1)} disabled={n === total - 1} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro disabled:opacity-30" aria-label="Pantalla siguiente"><ChevronRight size={17} /></button>
              <button onClick={() => setIndice((v) => !v)} className={`grid h-8 w-8 place-items-center rounded border ${indice ? "border-oro text-oro2" : "border-linea2"} hover:border-oro`} aria-label="Índice (G)" title="Índice (G)"><LayoutGrid size={16} /></button>
            </>
          )}
          <button onClick={() => setNegro((v) => !v)} className={`grid h-8 w-8 place-items-center rounded border ${negro ? "border-oro text-oro2" : "border-linea2"} hover:border-oro`} aria-label="Pantalla en negro (B)" title="Pantalla en negro (B)"><MonitorOff size={16} /></button>
          <button onClick={alternarCompleta} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro" aria-label="Pantalla completa (F)" title="Pantalla completa (F)">{completa ? <Minimize size={16} /> : <Maximize size={16} />}</button>
          <button onClick={() => (fase ? setHash("") : salir())} className="grid h-8 w-8 place-items-center rounded border border-linea2 hover:border-oro" aria-label={fase ? "Volver a elegir fase" : "Salir del modo audiencia"} title={fase ? "Volver a elegir fase" : "Salir"}><X size={17} /></button>
        </div>
      </div>

      {indice && fase && (
        <div className="absolute inset-x-0 bottom-[54px] z-10 border-t border-linea bg-[rgb(12_26_43/0.97)] p-5">
          <div className="flex flex-wrap gap-3">
            {fase.pantallas.map((x, i) => (
              <button key={x.titulo} onClick={() => { ir(i); setIndice(false); }} className={`min-w-[170px] rounded-lg border px-3 py-3 text-left text-[13px] ${i === n ? "border-oro2 bg-[rgb(182_154_101/0.15)]" : "border-linea2 hover:border-oro"}`}>
                <span className="font-mono block text-oro2">{String(i + 1).padStart(2, "0")}</span>{x.titulo}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2">
              {FASES.filter((f) => f.id !== fase.id).map((f) => (
                <button key={f.id} onClick={() => { elegir(f.id); setIndice(false); }} className="rounded-lg border border-linea2 px-3 py-2 text-[13px] hover:border-oro"><FileText size={14} className="mr-1.5 inline text-oro" />{f.nombre}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {ev && <VisorEvidencia evidencia={ev} lista={ORDEN_PRUEBAS} cambiar={setEvAbierta} cerrar={() => setEvAbierta(null)} sala />}
    </div>
  );
}
