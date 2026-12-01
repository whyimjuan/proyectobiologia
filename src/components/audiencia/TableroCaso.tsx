"use client";

import { CASO, sujetoPorId } from "@/data/caso";

/** Cada paso del caso, en orden cronológico, con las pruebas desahogadas que lo acreditan. */
const PASOS: { fecha: string; texto: string; pruebas: string[] }[] = [
  { fecha: "12 may", texto: "Aprueba el «Proyecto Azul»: declarar el agave como ornamental", pruebas: ["P-11", "P-14"] },
  { fecha: "2 jun", texto: "Se reserva la autorización de todo pago mayor a $10,000", pruebas: ["P-18"] },
  { fecha: "5 ago · 10:22", texto: "Autoriza el pago de la compra del agave azul", pruebas: ["P-12", "P-01"] },
  { fecha: "5 ago · 21:42", texto: "Ofrece «una cantidad extra de dinero» a la inspectora", pruebas: ["P-09"] },
  { fecha: "5 ago · 21:47", texto: "«Si no colaboras, esto se va a poner peor para ti»", pruebas: ["P-09"] },
  { fecha: "5 ago · 21:58", texto: "«Do it the other way… Approved. Call it consulting»", pruebas: ["P-11"] },
  { fecha: "7 ago · 02:13", texto: "Autoriza los $85,000 al falsificador", pruebas: ["P-13", "P-08"] },
  { fecha: "9 ago", texto: "Certificado falso: «Agave americana», «libre de picudo»", pruebas: ["P-04", "P-03"] },
  { fecha: "3–4 sep", texto: "China: agave azul con picudo vivo", pruebas: ["P-05", "P-07", "P-06"] },
  { fecha: "4 sep", texto: "«Delete this whole conversation»", pruebas: ["P-11"] },
  { fecha: "5 sep", texto: "Boleto solo de ida a Nom Pen", pruebas: ["P-17A"] },
  { fecha: "20 sep", texto: "Detenido en Fráncfort, un día antes de volar", pruebas: ["P-17B"] },
];

/** Posición (en % del tablero) de cada tarjeta, repartidas en una elipse en el sentido del reloj. */
const POS = PASOS.map((_, i) => {
  const a = ((-165 + i * 30) * Math.PI) / 180;
  return { x: 50 + 39 * Math.cos(a), y: 50 + 37 * Math.sin(a) };
});

const RETRASO = 0.35; // segundos entre un hilo y el siguiente

/** Tablero del caso: todos los hilos llegan al acusado. */
export function TableroCaso({ abrir }: { abrir: (id: string) => void }) {
  const acusado = sujetoPorId("S-01")!;
  return (
    <div className="relative min-h-0 flex-1">
      {/* Hilos */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {POS.map((p, i) => (
          <line key={i} x1={p.x} y1={p.y} x2={50} y2={50} stroke="#6b1d2e" strokeWidth={1.6} vectorEffect="non-scaling-stroke"
            className="hilo-tablero" style={{ animationDelay: `${i * RETRASO}s` }} />
        ))}
      </svg>

      {/* Acusado al centro */}
      <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center border-2 border-[#111] bg-white px-[1.4vw] py-[1.4vh] text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={acusado.foto} alt={`Fotografía de ${acusado.nombre}`} className="h-[17vh] w-[17vh] rounded-full border border-[#111] object-cover object-[50%_28%]" />
        <div className="mt-[1vh] text-[clamp(17px,1.5vw,26px)] leading-none font-bold uppercase">{CASO.acusado}</div>
        <div className="mt-1 text-[clamp(12px,0.95vw,16px)] tracking-[0.08em] text-[#6b1d2e] uppercase">Acusado</div>
      </div>

      {/* Pasos */}
      {PASOS.map((s, i) => (
        <button key={i} onClick={() => abrir(s.pruebas[0])} title={`Exhibir ${s.pruebas[0]}`}
          className="tarjeta-tablero absolute w-[15.5vw] -translate-x-1/2 -translate-y-1/2 border border-[#111] bg-white px-[0.7vw] py-[0.8vh] text-left hover:bg-[#f1f1ee]"
          style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%`, animationDelay: `${i * RETRASO}s` }}>
          <div className="flex items-baseline justify-between gap-2 text-[clamp(11px,0.85vw,15px)]">
            <span className="font-bold text-[#6b1d2e]">{String(i + 1).padStart(2, "0")} · {s.fecha}</span>
            <span className="font-bold whitespace-nowrap">{s.pruebas.join(" · ")}</span>
          </div>
          <div className="mt-0.5 text-[clamp(12px,1vw,17px)] leading-tight">{s.texto}</div>
        </button>
      ))}
    </div>
  );
}
