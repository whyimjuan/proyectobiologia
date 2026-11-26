import {
  Home, FileText, Clock, Users, Network, MapPin, Folder, Files, ShieldCheck, Mic,
  Scale, BookOpen, Presentation, type LucideIcon,
} from "lucide-react";

export type ItemMenu = { href: string; titulo: string; icono: LucideIcon; fase: number };

export const MENU: { grupo: string; items: ItemMenu[] }[] = [
  { grupo: "General", items: [{ href: "/", titulo: "Dashboard", icono: Home, fase: 1 }] },
  {
    grupo: "Expediente",
    items: [
      { href: "/caso/", titulo: "Información del caso", icono: FileText, fase: 1 },
      { href: "/cronologia/", titulo: "Cronología", icono: Clock, fase: 3 },
      { href: "/sujetos/", titulo: "Sujetos y entidades", icono: Users, fase: 4 },
      { href: "/relaciones/", titulo: "Red de relaciones", icono: Network, fase: 4 },
      { href: "/mapa/", titulo: "Mapa geográfico", icono: MapPin, fase: 3 },
    ],
  },
  {
    grupo: "Evidencias",
    items: [
      { href: "/evidencias/", titulo: "Centro de evidencias", icono: Folder, fase: 2 },
      { href: "/documentacion/", titulo: "Documentación", icono: Files, fase: 2 },
      { href: "/custodia/", titulo: "Cadena de custodia", icono: ShieldCheck, fase: 2 },
      { href: "/testimonios/", titulo: "Testimonios", icono: Mic, fase: 4 },
    ],
  },
  {
    grupo: "Análisis",
    items: [
      { href: "/matriz/", titulo: "Matriz probatoria", icono: Scale, fase: 5 },
      { href: "/teoria/", titulo: "Teoría del caso", icono: BookOpen, fase: 5 },
    ],
  },
  { grupo: "Audiencia", items: [{ href: "/audiencia/", titulo: "Modo presentación", icono: Presentation, fase: 5 }] },
];

export const TODAS_LAS_SECCIONES = MENU.flatMap((g) => g.items);

export function seccionActual(pathname: string) {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return TODAS_LAS_SECCIONES.find((i) => (i.href === "/" ? p === "/" : p.startsWith(i.href))) ?? TODAS_LAS_SECCIONES[0];
}
