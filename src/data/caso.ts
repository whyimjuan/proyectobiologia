/**
 * Datos locales del expediente (material ficticio para simulación académica).
 *
 * Aquí se registran las evidencias reales del equipo. Los elementos marcados
 * como `pendiente: true` son espacios reservados: sustitúyelos por la
 * evidencia correspondiente (nombre, descripción, archivo, etc.).
 */

export type Corroboracion = "documentado" | "declarado" | "pendiente";

export const CASO = {
  expediente: "ACS-2026-001",
  nombre: "Operación Agave",
  subtitulo: "Tráfico internacional de plantas jóvenes de agave azul.",
  institucion: "Fiscalía General de la República",
  fiscalia: "Fiscalía Especializada en Investigación de Operaciones Internacionales",
  sistema: "Sistema de Gestión de Expedientes",
  acusado: "Jonathan",
  apertura: "Septiembre 2026",
  estado: "En investigación",
  paises: [
    { codigo: "MX", nombre: "México" },
    { codigo: "CN", nombre: "China" },
    { codigo: "DE", nombre: "Alemania" },
  ],
  material: "2 toneladas de plantas jóvenes de agave azul",
  resumen:
    "Jonathan, ciudadano chino, propietario y representante de una empresa de importación y exportación valuada en 2 mil millones de dólares, es señalado como responsable del envío de 2 toneladas de plantas jóvenes de agave azul desde Arandas, Jalisco, hacia China, con el presunto propósito de producir tequila fuera de México.",
} as const;

export type Acontecimiento = {
  id: string;
  fecha: string;
  fechaExacta: boolean;
  titulo: string;
  lugar: string;
  descripcion: string;
  corroboracion: Corroboracion;
  evidencias: string[];
  icono: "agave" | "camion" | "barco" | "inspeccion" | "detencion";
  bandera?: "MX" | "CN" | "DE";
};

/** Cronología. No se inventan fechas exactas que el caso no proporciona. */
export const ACONTECIMIENTOS: Acontecimiento[] = [
  {
    id: "AC-01",
    fecha: "5 ago 2026",
    fechaExacta: true,
    titulo: "Compra de agave en Arandas, Jalisco",
    lugar: "Arandas, Jalisco · México",
    descripcion:
      "Compra de 2 toneladas de plantas jóvenes de agave azul. El contrato se firmó sin la presencia física de Jonathan.",
    corroboracion: "documentado",
    evidencias: ["EV-001", "EV-002"],
    icono: "agave",
    bandera: "MX",
  },
  {
    id: "AC-02",
    fecha: "Agosto 2026",
    fechaExacta: false,
    titulo: "Transporte terrestre",
    lugar: "Arandas → Manzanillo · México",
    descripcion:
      "Traslado del cargamento por carretera hasta el puerto de Manzanillo, Colima. Fecha exacta no disponible.",
    corroboracion: "documentado",
    evidencias: ["EV-003"],
    icono: "camion",
    bandera: "MX",
  },
  {
    id: "AC-03",
    fecha: "Agosto 2026",
    fechaExacta: false,
    titulo: "Transporte marítimo desde Manzanillo",
    lugar: "Manzanillo, Colima → China",
    descripcion:
      "Despacho aduanal y embarque del cargamento con destino a China. Jonathan no estuvo presente en el despacho. Ruta marítima no especificada.",
    corroboracion: "declarado",
    evidencias: ["EV-004"],
    icono: "barco",
  },
  {
    id: "AC-04",
    fecha: "Septiembre 2026",
    fechaExacta: false,
    titulo: "Detección del cargamento en China",
    lugar: "China · ubicación de inspección pendiente",
    descripcion:
      "Durante una inspección aduanera en China el cargamento fue marcado como sospechoso y detectado.",
    corroboracion: "pendiente",
    evidencias: ["EV-005", "EV-006"],
    icono: "inspeccion",
    bandera: "CN",
  },
  {
    id: "AC-05",
    fecha: "Septiembre 2026",
    fechaExacta: false,
    titulo: "Detención de Jonathan en Alemania",
    lugar: "Alemania · ubicación pendiente",
    descripcion: "Detención del acusado en Alemania.",
    corroboracion: "pendiente",
    evidencias: ["EV-008"],
    icono: "detencion",
    bandera: "DE",
  },
];

export type CategoriaId =
  | "comercial"
  | "transporte"
  | "inspeccion"
  | "vegetal"
  | "comunicaciones"
  | "periciales"
  | "testimonios"
  | "otros";

export type EstadoEvidencia = "revisado" | "en-revision" | "sin-archivos";

export const CATEGORIAS: {
  id: CategoriaId;
  codigo: string;
  nombre: string;
  estado: EstadoEvidencia;
}[] = [
  { id: "comercial", codigo: "CAT-01", nombre: "Documentación Comercial", estado: "revisado" },
  { id: "transporte", codigo: "CAT-02", nombre: "Documentación de Transporte", estado: "revisado" },
  { id: "inspeccion", codigo: "CAT-03", nombre: "Inspección", estado: "en-revision" },
  { id: "vegetal", codigo: "CAT-04", nombre: "Material Vegetal", estado: "en-revision" },
  { id: "comunicaciones", codigo: "CAT-05", nombre: "Comunicaciones", estado: "en-revision" },
  { id: "periciales", codigo: "CAT-06", nombre: "Informes Periciales", estado: "en-revision" },
  { id: "testimonios", codigo: "CAT-07", nombre: "Testimonios", estado: "revisado" },
  { id: "otros", codigo: "CAT-08", nombre: "Otros Documentos", estado: "sin-archivos" },
];

export type Evidencia = {
  id: string;
  nombre: string;
  categoria: CategoriaId;
  descripcion: string;
  fuente: string;
  fecha: string;
  estado: EstadoEvidencia;
  /** Ruta del archivo dentro de /public/evidencias (PDF o imagen). */
  archivo?: string;
  pendiente?: boolean;
};

/** Espacios para las 8 evidencias del equipo. Sustituir por las reales. */
export const EVIDENCIAS: Evidencia[] = [
  { id: "EV-001", nombre: "Evidencia 1 (por registrar)", categoria: "comercial", descripcion: "", fuente: "", fecha: "5 ago 2026", estado: "revisado", pendiente: true },
  { id: "EV-002", nombre: "Evidencia 2 (por registrar)", categoria: "comercial", descripcion: "", fuente: "", fecha: "5 ago 2026", estado: "revisado", pendiente: true },
  { id: "EV-003", nombre: "Evidencia 3 (por registrar)", categoria: "transporte", descripcion: "", fuente: "", fecha: "Agosto 2026", estado: "revisado", pendiente: true },
  { id: "EV-004", nombre: "Evidencia 4 (por registrar)", categoria: "transporte", descripcion: "", fuente: "", fecha: "Agosto 2026", estado: "revisado", pendiente: true },
  { id: "EV-005", nombre: "Evidencia 5 (por registrar)", categoria: "inspeccion", descripcion: "", fuente: "", fecha: "Septiembre 2026", estado: "en-revision", pendiente: true },
  { id: "EV-006", nombre: "Evidencia 6 (por registrar)", categoria: "vegetal", descripcion: "", fuente: "", fecha: "Septiembre 2026", estado: "en-revision", pendiente: true },
  { id: "EV-007", nombre: "Evidencia 7 (por registrar)", categoria: "comunicaciones", descripcion: "", fuente: "", fecha: "—", estado: "en-revision", pendiente: true },
  { id: "EV-008", nombre: "Evidencia 8 (por registrar)", categoria: "periciales", descripcion: "", fuente: "", fecha: "Septiembre 2026", estado: "en-revision", pendiente: true },
];

export const TOTAL_TESTIMONIOS = 6;

export function evidenciaPorId(id: string) {
  return EVIDENCIAS.find((e) => e.id === id);
}

export function documentosEnCategoria(cat: CategoriaId) {
  if (cat === "testimonios") return TOTAL_TESTIMONIOS;
  return EVIDENCIAS.filter((e) => e.categoria === cat).length;
}

/** Coordenadas solo de lugares conocidos. China y Alemania: zona aproximada del país. */
export const LUGARES = {
  arandas: { nombre: "Arandas, Jalisco", coord: [20.7058, -102.3463] as [number, number] },
  manzanillo: { nombre: "Manzanillo, Colima", coord: [19.0522, -104.3158] as [number, number] },
  china: { nombre: "China", coord: [33, -256] as [number, number], pendiente: true },
  alemania: { nombre: "Alemania", coord: [51, -350] as [number, number], pendiente: true },
};
