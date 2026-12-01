"use client";

import { Permanent_Marker, Special_Elite } from "next/font/google";
import { CASO, sujetoPorId } from "@/data/caso";

const marcador = Permanent_Marker({ subsets: ["latin"], weight: "400" });
const maquina = Special_Elite({ subsets: ["latin"], weight: "400" });

type Estilo = "ficha" | "manila" | "amarillo" | "rosa" | "azul";

/** Cada paso del caso, en orden cronológico, con las pruebas desahogadas que lo acreditan. */
const PASOS: { fecha: string; texto: string; pruebas: string[]; estilo: Estilo }[] = [
  { fecha: "12 may", texto: "Aprueba el «Proyecto Azul»: declarar el agave como ornamental", pruebas: ["P-11", "P-14"], estilo: "ficha" },
  { fecha: "2 jun", texto: "Se reserva la autorización de todo pago mayor a $10,000", pruebas: ["P-18"], estilo: "manila" },
  { fecha: "5 ago · 10:22", texto: "Autoriza el pago de la compra del agave azul", pruebas: ["P-12", "P-01"], estilo: "ficha" },
  { fecha: "5 ago · 21:42", texto: "«Una cantidad extra de dinero»", pruebas: ["P-09"], estilo: "amarillo" },
  { fecha: "5 ago · 21:47", texto: "«Si no colaboras, esto se va a poner peor para ti»", pruebas: ["P-09"], estilo: "rosa" },
  { fecha: "5 ago · 21:58", texto: "«Do it the other way… Approved. Call it consulting»", pruebas: ["P-11"], estilo: "amarillo" },
  { fecha: "7 ago · 02:13", texto: "Autoriza $85,000 al falsificador", pruebas: ["P-13", "P-08"], estilo: "ficha" },
  { fecha: "9 ago", texto: "Certificado FALSO: «Agave americana», «libre de picudo»", pruebas: ["P-04", "P-03"], estilo: "manila" },
  { fecha: "3–4 sep", texto: "China: agave azul con picudo vivo", pruebas: ["P-05", "P-07", "P-06"], estilo: "ficha" },
  { fecha: "4 sep", texto: "«Delete this whole conversation»", pruebas: ["P-11"], estilo: "azul" },
  { fecha: "5 sep", texto: "Boleto SOLO DE IDA a Nom Pen", pruebas: ["P-17A"], estilo: "manila" },
  { fecha: "20 sep", texto: "Detenido en Fráncfort, un día antes de volar", pruebas: ["P-17B"], estilo: "ficha" },
];

const GIRO = [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1, 3, -2, 1.5];

/** Chinche de cada tarjeta (en % del tablero), repartidas en una elipse en el sentido del reloj. */
const PIN = PASOS.map((_, i) => {
  const a = ((-165 + i * 30) * Math.PI) / 180;
  return { x: 50 + 39.5 * Math.cos(a), y: 49 + 35 * Math.sin(a) };
});
const CENTRO = { x: 50, y: 50 };
const RETRASO = 0.35; // segundos entre un hilo y el siguiente

/** Textura de corcho dibujada con degradados (sin imágenes). */
const CORCHO: React.CSSProperties = {
  backgroundColor: "#c4935d",
  backgroundImage: [
    "radial-gradient(rgba(110,66,28,0.45) 1px, transparent 1.6px)",
    "radial-gradient(rgba(255,228,185,0.35) 1px, transparent 1.6px)",
    "radial-gradient(rgba(85,48,18,0.35) 1.6px, transparent 2.2px)",
    "radial-gradient(ellipse at 30% 20%, rgba(255,220,170,0.25), transparent 60%)",
  ].join(", "),
  backgroundSize: "7px 7px, 11px 11px, 19px 19px, 100% 100%",
  backgroundPosition: "0 0, 3px 5px, 9px 2px, 0 0",
};

/** Hilo con una ligera caída, como estambre tensado entre dos chinches. */
function hilo(a: { x: number; y: number }, b: { x: number; y: number }, caida: number) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 + caida;
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
}

const PAPEL: Record<Estilo, string> = {
  ficha: "bg-[#fbfaf3] [background-image:repeating-linear-gradient(transparent_0,transparent_1.45em,#cfe0ef_1.45em,#cfe0ef_calc(1.45em+1px))] border-t-[3px] border-t-[#d9534f]",
  manila: "bg-[#e3c88f]",
  amarillo: "bg-[#f7e57d]",
  rosa: "bg-[#f6b8c9]",
  azul: "bg-[#aed8f2]",
};

function Chinche({ x, y, retraso }: { x: number; y: number; retraso?: number }) {
  return (
    <span className="tarjeta-tablero pointer-events-none absolute z-30 h-[15px] w-[15px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[2px_3px_3px_rgba(0,0,0,0.45)]"
      style={{ left: `${x}%`, top: `${y}%`, animationDelay: retraso !== undefined ? `${retraso}s` : undefined, background: "radial-gradient(circle at 35% 30%, #ff8a8a 0, #d01e28 45%, #7d0b12 100%)" }} />
  );
}

/** Tablero del caso estilo corcho: todos los hilos llegan al acusado. */
export function TableroCaso({ abrir }: { abrir: (id: string) => void }) {
  const acusado = sujetoPorId("S-01")!;
  return (
    <div className="h-full w-full bg-[#5b3a1f] p-[1.1vw] shadow-[inset_0_0_0_2px_#3e2612]">
      <div className="relative h-full w-full overflow-hidden shadow-[inset_0_0_30px_rgba(60,30,5,0.55)]" style={CORCHO}>

        {/* Título */}
        <div className="absolute top-[1.8%] left-1/2 z-20 -translate-x-1/2 -rotate-1 bg-[#fbfaf3] px-[1.6vw] pt-[0.7vh] pb-[0.9vh] text-center shadow-[3px_4px_8px_rgba(0,0,0,0.35)]">
          <span className="absolute -top-[9px] left-1/2 h-[20px] w-[90px] -translate-x-1/2 rotate-2 bg-[rgba(240,230,200,0.75)] shadow-sm" />
          <div className={`${marcador.className} text-[clamp(20px,2vw,36px)] leading-none text-[#1d1d1d]`}>OPERACIÓN AGAVE</div>
          <div className={`${maquina.className} mt-1 text-[clamp(11px,0.85vw,15px)] text-[#333]`}>{CASO.causa} · M.P.F. vs. {CASO.acusado}</div>
        </div>

        {/* Hilos rojos: cada paso al acusado, y la línea del tiempo entre pasos */}
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {PIN.slice(1).map((p, i) => (
            <path key={`t${i}`} d={hilo(PIN[i], p, 1.5)} fill="none" stroke="#9c1a22" strokeWidth={1.3} strokeOpacity={0.7} vectorEffect="non-scaling-stroke"
              className="hilo-tablero" style={{ animationDelay: `${(i + 1) * RETRASO}s` }} />
          ))}
          {PIN.map((p, i) => (
            <path key={i} d={hilo(p, CENTRO, 3)} fill="none" stroke="#d3212c" strokeWidth={2.6} vectorEffect="non-scaling-stroke"
              className="hilo-tablero" style={{ animationDelay: `${i * RETRASO}s`, filter: "drop-shadow(1px 2px 1px rgba(0,0,0,0.35))" }} />
          ))}
        </svg>

        {/* Tarjetas */}
        {PASOS.map((s, i) => {
          const nota = s.estilo === "amarillo" || s.estilo === "rosa" || s.estilo === "azul";
          return (
            <button key={i} onClick={() => abrir(s.pruebas[0])} title={`Exhibir ${s.pruebas[0]}`}
              className={`tarjeta-tablero absolute z-0 -translate-x-1/2 px-[0.8vw] pt-[1.5vh] pb-[1vh] text-left text-[#1d1d1d] shadow-[3px_5px_9px_rgba(0,0,0,0.4)] transition-transform hover:scale-105 ${nota ? "w-[13.5vw]" : "w-[15.5vw]"} ${PAPEL[s.estilo]}`}
              style={{ left: `${PIN[i].x}%`, top: `calc(${PIN[i].y}% - 9px)`, rotate: `${GIRO[i]}deg`, animationDelay: `${i * RETRASO}s` }}>
              <div className="flex items-baseline justify-between gap-2">
                <span className={`${maquina.className} text-[clamp(11px,0.85vw,15px)] text-[#7d0b12]`}>{s.fecha}</span>
                <span className="flex gap-1">
                  {s.pruebas.map((id) => (
                    <span key={id} className="rounded-sm bg-[#b3141b] px-1 font-sans text-[clamp(9px,0.7vw,12px)] font-bold text-white">{id}</span>
                  ))}
                </span>
              </div>
              <div className={`mt-1 leading-snug ${nota ? `${marcador.className} text-[clamp(13px,1.1vw,20px)]` : `${maquina.className} text-[clamp(12px,0.98vw,17px)]`}`}>
                {s.texto}
              </div>
            </button>
          );
        })}

        {/* Chinches de las tarjetas */}
        {PIN.map((p, i) => <Chinche key={i} x={p.x} y={p.y} retraso={i * RETRASO} />)}

        {/* Acusado al centro: fotografía tipo polaroid */}
        <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 -rotate-2 bg-[#fdfdfb] p-[1vh] pb-[1.3vh] shadow-[5px_8px_16px_rgba(0,0,0,0.5)]">
          <span className="absolute -top-[10px] -left-[18px] h-[22px] w-[70px] -rotate-[30deg] bg-[rgba(240,230,200,0.75)]" />
          <span className="absolute -top-[10px] -right-[18px] h-[22px] w-[70px] rotate-[30deg] bg-[rgba(240,230,200,0.75)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={acusado.foto} alt={`Fotografía de ${acusado.nombre}`} className="h-[25vh] w-[23vh] object-cover object-[50%_30%]" />
          <div className={`${marcador.className} mt-[0.8vh] text-center text-[clamp(18px,1.7vw,30px)] leading-none text-[#1d1d1d]`}>{CASO.acusado.toUpperCase()}</div>
          <div className={`${marcador.className} mt-[0.5vh] max-w-[23vh] text-center text-[clamp(11px,0.85vw,15px)] leading-tight text-[#b3141b]`}>«Cada paso lo ordenó y lo pagó él»</div>
        </div>
      </div>
    </div>
  );
}
