"use client";

import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import { ACONTECIMIENTOS_CLAVE, LUGARES, type LugarId, type Sitio } from "@/data/caso";

/** Encuadre del mapa para cada sitio. */
const VISTAS: Record<Sitio, [[number, number], number]> = {
  arandas: [LUGARES.arandas.coord, 8],
  manzanillo: [LUGARES.manzanillo.coord, 8],
  ruta: [[19.9, -103.3], 7],
  pacifico: [[24, -180], 2],
  qinzhou: [LUGARES.qinzhou.coord, 6],
  shenzhen: [LUGARES.shenzhen.coord, 6],
  frankfurt: [LUGARES.frankfurt.coord, 6],
};
/** Marcador que se resalta para cada sitio. */
const MARCADOR: Record<Sitio, LugarId> = {
  arandas: "arandas", manzanillo: "manzanillo", ruta: "manzanillo", pacifico: "manzanillo",
  qinzhou: "qinzhou", shenzhen: "shenzhen", frankfurt: "frankfurt",
};
/** Índice del acontecimiento clave que se abre al hacer clic en cada lugar. */
const indiceDe = (l: LugarId) => ACONTECIMIENTOS_CLAVE.findIndex((a) => a.sitio && MARCADOR[a.sitio] === l);

export function MapaRuta({
  activo, onSeleccionar, interactivo = false,
}: { activo: number | null; onSeleccionar: (i: number) => void; interactivo?: boolean }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const mapa = useRef<Leaflet.Map | null>(null);
  const marcadores = useRef<Partial<Record<LugarId, Leaflet.Marker>>>({});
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
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Esri, HERE, Garmin, © OpenStreetMap",
        maxZoom: 16,
      }).addTo(m);

      const A = LUGARES.arandas.coord, M = LUGARES.manzanillo.coord, Q = LUGARES.qinzhou.coord;
      const S = LUGARES.shenzhen.coord, F = LUGARES.frankfurt.coord;
      // Tramo terrestre Arandas → Manzanillo (aproximado, animado)
      L.polyline([A, [20.2, -103.2], [19.6, -103.7], M], { color: "#6b1d2e", weight: 3, className: "ruta-animada" })
        .addTo(m).bindTooltip("Traslado terrestre · 6 ago 2026", { sticky: true, className: "etiqueta-mapa" });
      // Tramo marítimo (esquemático)
      L.polyline([M, [17, -140], [17, -200], [19, -240], Q], { color: "#6b1d2e", weight: 1.8, opacity: 0.8, dashArray: "2 8" })
        .addTo(m).bindTooltip("MV Pacific Lotus · viaje 26W33 · trazo esquemático", { sticky: true, className: "etiqueta-mapa" });
      // Órdenes desde la sede (Shenzhen) hacia México
      L.polyline([S, [40, -200], [32, -130], M], { color: "#333333", weight: 1.2, opacity: 0.6, dashArray: "1 7" })
        .addTo(m).bindTooltip("Órdenes y pagos a distancia (correo, WhatsApp, WeChat, banca)", { sticky: true, className: "etiqueta-mapa" });

      const punto = (id: LugarId, dir: "left" | "right" | "top" | "bottom") => {
        const l = LUGARES[id];
        const mk = L.marker(l.coord, { icon: L.divIcon({ className: "", html: '<div class="punto-mapa"></div>', iconSize: [16, 16] }) }).addTo(m);
        const off: Record<typeof dir, [number, number]> = { right: [12, 0], left: [-12, 0], top: [0, -12], bottom: [0, 12] };
        mk.bindTooltip(`${l.nombre}<small>${l.detalle}</small>`, { permanent: true, direction: dir, offset: off[dir], className: "etiqueta-mapa" });
        mk.on("click", () => { const i = indiceDe(id); if (i >= 0) seleccionar.current(i); });
        marcadores.current[id] = mk;
      };
      punto("arandas", "right");
      punto("manzanillo", "left");
      punto("qinzhou", "bottom");
      punto("shenzhen", "right");
      punto("frankfurt", "left");

      m.fitBounds([A, M, Q, F], { paddingTopLeft: [40, 80], paddingBottomRight: [40, 90] });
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
    const sitio = activo === null ? null : ACONTECIMIENTOS_CLAVE[activo]?.sitio;
    if (!m || !sitio) return;
    const [c, z] = VISTAS[sitio];
    m.flyTo(c, z, { duration: 1.2 });
    Object.values(marcadores.current).forEach((mk) => mk?.getElement()?.firstElementChild?.classList.remove("activo"));
    marcadores.current[MARCADOR[sitio]]?.getElement()?.firstElementChild?.classList.add("activo");
  }, [activo, listo]);

  return <div ref={contenedor} className="mapa-oscuro absolute inset-0" aria-label={`Mapa de la ruta: ${ACONTECIMIENTOS_CLAVE.length} acontecimientos clave`} />;
}
