"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Maximize, MapPin, Info } from "lucide-react";
import { ACONTECIMIENTOS_CLAVE as ACONTECIMIENTOS } from "@/data/caso";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";
import { useHash } from "@/lib/useHash";
import { Bandera } from "@/components/Bandera";
import { EncabezadoPagina, Etiqueta } from "@/components/ui";

const MapaRuta = dynamic(() => import("@/components/dashboard/MapaRuta").then((m) => m.MapaRuta), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-items-center text-[13px] text-suave">Cargando mapa…</div>,
});

export function MapaCompleto() {
  const [hash, setHash] = useHash();
  const [reproduciendo, setReproduciendo] = useState(false);
  const marco = useRef<HTMLDivElement>(null);
  const idx = ACONTECIMIENTOS.findIndex((a) => a.id === hash);
  const activo = idx >= 0 ? idx : null;

  const seleccionar = useCallback((i: number) => setHash(ACONTECIMIENTOS[i].id), [setHash]);

  useEffect(() => {
    if (!reproduciendo) return;
    const t = setInterval(() => {
      const sig = activo === null ? 0 : activo + 1;
      if (sig >= ACONTECIMIENTOS.length) setReproduciendo(false);
      else seleccionar(sig);
    }, 2800);
    return () => clearInterval(t);
  }, [reproduciendo, activo, seleccionar]);

  const reproducir = () => {
    if (!reproduciendo && activo === ACONTECIMIENTOS.length - 1) seleccionar(0);
    else if (!reproduciendo && activo === null) seleccionar(0);
    setReproduciendo((r) => !r);
  };

  return (
    <div className="grid gap-5 pb-4">
      <EncabezadoPagina etiqueta="EXPEDIENTE · GEOGRAFÍA" titulo="Mapa geográfico" subtitulo="La Ruta del Agave: Arandas → Manzanillo → Qinzhou → Fráncfort." />

      <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <div ref={marco} className="panel h-[min(68vh,700px)] min-h-[440px] bg-[#0b1828]">
          <MapaRuta activo={activo} onSeleccionar={seleccionar} interactivo />
          <div className="absolute top-4 left-4 z-[600] flex gap-2">
            <button onClick={reproducir} className="inline-flex items-center gap-2 rounded-md border border-oro bg-[rgb(12_26_43/0.85)] px-3.5 py-2 text-[14px] text-oro2 hover:bg-[rgb(182_154_101/0.2)]">
              {reproduciendo ? <Pause size={16} /> : <Play size={16} />} {reproduciendo ? "Pausar recorrido" : "Reproducir recorrido"}
            </button>
            <button onClick={() => (document.fullscreenElement ? document.exitFullscreen() : marco.current?.requestFullscreen())} className="grid h-[38px] w-[38px] place-items-center rounded-md border border-linea bg-[rgb(12_26_43/0.85)] text-suave hover:text-white" aria-label="Pantalla completa">
              <Maximize size={17} />
            </button>
          </div>
          <div className="absolute bottom-4 left-4 z-[600] grid gap-1.5 rounded-md border border-linea bg-[rgb(10_22_37/0.88)] px-3.5 py-2.5 text-[12.5px]">
            <span className="flex items-center gap-2"><span className="h-[3px] w-6 bg-oro2" /> Trayecto terrestre (aproximado)</span>
            <span className="flex items-center gap-2"><span className="h-0 w-6 border-t-2 border-dotted border-oro2/70" /> Trayecto marítimo (trazo esquemático)</span>
            <span className="flex items-center gap-2"><span className="h-0 w-6 border-t-2 border-dotted border-[#a9bfd4]/70" /> Órdenes y pagos desde Shenzhen</span>
          </div>
        </div>

        <aside className="grid content-start gap-2.5">
          {ACONTECIMIENTOS.map((a, i) => {
            const on = activo === i;
            const c = ETIQUETA_CORROBORACION[a.corroboracion];
            return (
              <button key={a.id} onClick={() => { setReproduciendo(false); seleccionar(i); }} className={`rounded-lg border p-4 text-left transition-colors ${on ? "border-oro2 bg-[rgb(182_154_101/0.12)]" : "border-linea2 hover:border-linea"}`}>
                <div className="flex items-center gap-2">
                  <span className="font-mono grid h-7 w-7 place-items-center rounded-full border border-oro text-[12px] text-oro2">{i + 1}</span>
                  <span className="text-[13px] text-suave">{a.fecha}{a.hora && ` · ${a.hora} h`}</span>
                  {a.bandera && <Bandera pais={a.bandera} className="ml-auto" />}
                </div>
                <div className="font-plex mt-2 text-[16px] font-medium">{a.titulo}</div>
                <div className="mt-0.5 flex items-center gap-1 text-[13px] text-suave"><MapPin size={13} /> {a.lugar}</div>
                {on && (
                  <div className="aparecer mt-3 border-t border-linea2 pt-3">
                    <p className="text-[14px] leading-relaxed text-[#dce3ea]">{a.descripcion}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <Etiqueta clase={c.clase}>{c.texto}</Etiqueta>
                      <Link href={`/cronologia/#${a.id}`} onClick={(e) => e.stopPropagation()} className="ml-auto text-[13px] text-oro2 underline underline-offset-4">Cronología →</Link>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
          <p className="mt-1 flex gap-2 text-[12.5px] leading-relaxed text-suave">
            <Info size={15} className="mt-0.5 shrink-0" />
            Se muestran los {ACONTECIMIENTOS.length} acontecimientos clave. La cronología completa tiene todos los hechos con
            sus pruebas. El trazo marítimo es esquemático: el expediente no precisa la ruta del buque.
          </p>
        </aside>
      </div>
    </div>
  );
}
