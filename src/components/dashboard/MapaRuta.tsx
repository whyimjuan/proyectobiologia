"use client";

import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import { ACONTECIMIENTOS, LUGARES } from "@/data/caso";

/** Encuadre de cada acontecimiento. China y Alemania: vista del país, nunca un punto exacto. */
const VISTAS: [[number, number], number][] = [
  [LUGARES.arandas.coord, 8],
  [[19.9, -103.3], 7],
  [[28, -180], 2],
  [LUGARES.china.coord, 3],
  [LUGARES.alemania.coord, 4],
];

export function MapaRuta({
  activo, onSeleccionar, interactivo = false,
}: { activo: number | null; onSeleccionar: (i: number) => void; interactivo?: boolean }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const mapa = useRef<Leaflet.Map | null>(null);
  const marcadores = useRef<Record<number, Leaflet.Marker>>({});
  const seleccionar = useRef(onSeleccionar);
  const [listo, setListo] = useState(false);
  useEffect(() => {
    seleccionar.current = onSeleccionar;
  }, [onSeleccionar]);

  useEffect(() => {
    let cancelado = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelado || !contenedor.current || mapa.current) return;
      const m = L.map(contenedor.current, { zoomControl: interactivo, scrollWheelZoom: interactivo, worldCopyJump: false });
      if (interactivo) m.zoomControl.setPosition("bottomright");
      mapa.current = m;
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Esri, Maxar, Earthstar Geographics",
        maxZoom: 12,
      }).addTo(m);

      const A = LUGARES.arandas.coord, M = LUGARES.manzanillo.coord, CN = LUGARES.china.coord, DE = LUGARES.alemania.coord;
      // Trayecto terrestre aproximado (animado)
      L.polyline([A, [20.2, -103.2], [19.6, -103.7], M], { color: "#DCC48F", weight: 3, className: "ruta-animada" }).addTo(m);
      // Trayecto marítimo: esquemático, ruta no especificada en el expediente
      L.polyline([M, [24, -150], [30, -200], CN], { color: "#DCC48F", weight: 1.5, opacity: 0.55, dashArray: "2 8" })
        .addTo(m)
        .bindTooltip("Trayecto marítimo declarado · ruta no especificada", { sticky: true, className: "etiqueta-mapa" });

      const punto = (ll: [number, number], i: number, etiqueta: string, sub: string, dir: "left" | "right") => {
        const mk = L.marker(ll, { icon: L.divIcon({ className: "", html: '<div class="punto-mapa"></div>', iconSize: [16, 16] }) }).addTo(m);
        mk.bindTooltip(etiqueta + (sub ? `<small>${sub}</small>` : ""), {
          permanent: true, direction: dir, offset: dir === "right" ? [12, 0] : [-12, 0], className: "etiqueta-mapa",
        });
        mk.on("click", () => seleccionar.current(i));
        marcadores.current[i] = mk;
      };
      const zona = (ll: [number, number], i: number, etiqueta: string, dir: "left" | "right") => {
        L.circle(ll, { radius: 900000, color: "#DCC48F", weight: 1, dashArray: "4 6", fillColor: "#DCC48F", fillOpacity: 0.08 })
          .addTo(m)
          .on("click", () => seleccionar.current(i));
        punto(ll, i, etiqueta, "ubicación pendiente", dir);
      };
      punto(A, 0, "Arandas, Jalisco", "", "left");
      punto(M, 2, "Manzanillo, Colima", "", "left");
      zona(CN, 3, "China", "right");
      zona(DE, 4, "Alemania", "left");

      m.fitBounds([A, M, CN], { paddingTopLeft: [40, 80], paddingBottomRight: [40, 90] });
      setListo(true);
    })();
    return () => {
      cancelado = true;
      mapa.current?.remove();
      mapa.current = null;
    };
    // El mapa se crea una sola vez; `interactivo` no cambia durante la vida del componente.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mover el mapa al acontecimiento activo
  useEffect(() => {
    const m = mapa.current;
    if (!m || activo === null) return;
    const [c, z] = VISTAS[activo];
    m.flyTo(c, z, { duration: 1.2 });
    const marcadorDe: Record<number, number> = { 0: 0, 1: 0, 2: 2, 3: 3, 4: 4 };
    Object.values(marcadores.current).forEach((mk) => mk.getElement()?.firstElementChild?.classList.remove("activo"));
    marcadores.current[marcadorDe[activo]]?.getElement()?.firstElementChild?.classList.add("activo");
  }, [activo, listo]);

  return <div ref={contenedor} className="mapa-oscuro absolute inset-0" aria-label={`Mapa de la ruta: ${ACONTECIMIENTOS.length} acontecimientos`} />;
}
