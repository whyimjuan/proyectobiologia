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
  /**
   * Archivo dentro de /public/evidencias: PDF (.pdf) o imagen (.jpg, .png, .webp).
   * Ejemplo: archivo: "/evidencias/EV-001.pdf". Para varias imágenes usa `archivos`.
   */
  archivo?: string;
  archivos?: string[];
  /** Sujetos relacionados (ids de SUJETOS). */
  sujetos?: string[];
  /** Registros de cadena de custodia (opcional). */
  custodia?: RegistroCustodia[];
  pendiente?: boolean;
};

/** Etapas estándar de la cadena de custodia. */
export const ETAPAS_CUSTODIA = [
  { id: "obtencion", nombre: "Obtención / recolección" },
  { id: "embalaje", nombre: "Embalaje y etiquetado" },
  { id: "traslado", nombre: "Traslado" },
  { id: "recepcion", nombre: "Recepción y registro" },
  { id: "analisis", nombre: "Análisis / revisión" },
  { id: "resguardo", nombre: "Resguardo" },
] as const;
export type EtapaCustodia = (typeof ETAPAS_CUSTODIA)[number]["id"];

export type RegistroCustodia = {
  etapa: EtapaCustodia;
  fecha: string;
  responsable: string;
  lugar?: string;
  nota?: string;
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

export function evidenciaPorId(id: string) {
  return EVIDENCIAS.find((e) => e.id === id);
}

/** Todos los archivos de una evidencia (vacío si aún no se carga). */
export function archivosDe(e: { archivo?: string; archivos?: string[] }) {
  return [...(e.archivo ? [e.archivo] : []), ...(e.archivos ?? [])];
}

export function tipoArchivo(ruta: string): "pdf" | "imagen" | "audio" | "video" | "otro" {
  const ext = ruta.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (["jpg", "jpeg", "png", "webp", "gif", "avif"].includes(ext)) return "imagen";
  if (["mp3", "wav", "m4a", "ogg"].includes(ext)) return "audio";
  if (["mp4", "webm", "mov"].includes(ext)) return "video";
  return "otro";
}

/** Acontecimientos en los que aparece una evidencia. */
export function acontecimientosDe(evId: string) {
  return ACONTECIMIENTOS.filter((a) => a.evidencias.includes(evId));
}

// ─────────────────────────── Sujetos y entidades ───────────────────────────

export type TipoSujeto = "persona" | "empresa" | "autoridad" | "objeto";

export type Sujeto = {
  id: string;
  nombre: string;
  tipo: TipoSujeto;
  rol: string;
  descripcion: string;
  pais?: "MX" | "CN" | "DE";
  /** true = identidad por registrar por el equipo. */
  porIdentificar?: boolean;
  /** Foto en /public (opcional). */
  foto?: string;
};

/** Solo roles que se desprenden del caso; las identidades se registran después. */
export const SUJETOS: Sujeto[] = [
  { id: "S-01", nombre: "Jonathan", tipo: "persona", rol: "Acusado", pais: "CN",
    descripcion: "Ciudadano chino. Propietario y representante de la empresa de importación y exportación. No estuvo presente en la firma del contrato ni en el despacho aduanal. Detenido en Alemania en septiembre." },
  { id: "S-02", nombre: "Empresa de importación y exportación", tipo: "empresa", rol: "Persona moral relacionada", porIdentificar: true,
    descripcion: "Empresa valuada en 2 mil millones de dólares, propiedad de Jonathan y representada por él. Razón social por registrar." },
  { id: "S-03", nombre: "Vendedor del agave", tipo: "persona", rol: "Contraparte del contrato", pais: "MX", porIdentificar: true,
    descripcion: "Parte vendedora de las 2 toneladas de plantas jóvenes de agave azul en Arandas, Jalisco." },
  { id: "S-04", nombre: "Firmante del contrato", tipo: "persona", rol: "Representante en la compra", pais: "MX", porIdentificar: true,
    descripcion: "Persona que firmó el contrato de compraventa del 5 de agosto en lugar de Jonathan." },
  { id: "S-05", nombre: "Transportista terrestre", tipo: "empresa", rol: "Traslado Arandas → Manzanillo", pais: "MX", porIdentificar: true,
    descripcion: "Responsable del traslado del cargamento por carretera hasta el puerto de Manzanillo." },
  { id: "S-06", nombre: "Agente aduanal", tipo: "persona", rol: "Despacho en Manzanillo", pais: "MX", porIdentificar: true,
    descripcion: "Realizó el despacho aduanal del cargamento en Manzanillo; Jonathan no estuvo presente." },
  { id: "S-07", nombre: "Autoridad aduanera de China", tipo: "autoridad", rol: "Inspección y detección", pais: "CN",
    descripcion: "Marcó el cargamento como sospechoso y lo detectó durante una inspección aduanera." },
  { id: "S-08", nombre: "Autoridades de Alemania", tipo: "autoridad", rol: "Detención", pais: "DE",
    descripcion: "Realizaron la detención de Jonathan en septiembre." },
  { id: "S-09", nombre: "Cargamento de agave azul", tipo: "objeto", rol: "Objeto material", pais: "MX",
    descripcion: "2 toneladas de plantas jóvenes de agave azul adquiridas en Arandas, Jalisco. Primer intento de envío, detectado en China." },
];

export type Relacion = {
  id: string;
  de: string;
  a: string;
  etiqueta: string;
  corroboracion: Corroboracion;
  evidencias: string[];
};

export const RELACIONES: Relacion[] = [
  { id: "R-01", de: "S-01", a: "S-02", etiqueta: "Propietario y representante", corroboracion: "declarado", evidencias: [] },
  { id: "R-02", de: "S-02", a: "S-04", etiqueta: "Representación en la compra", corroboracion: "pendiente", evidencias: ["EV-001"] },
  { id: "R-03", de: "S-04", a: "S-03", etiqueta: "Contrato · 5 ago", corroboracion: "documentado", evidencias: ["EV-001", "EV-002"] },
  { id: "R-04", de: "S-03", a: "S-09", etiqueta: "Vende", corroboracion: "documentado", evidencias: ["EV-002"] },
  { id: "R-05", de: "S-05", a: "S-09", etiqueta: "Traslada a Manzanillo", corroboracion: "documentado", evidencias: ["EV-003"] },
  { id: "R-06", de: "S-06", a: "S-09", etiqueta: "Despacho y embarque", corroboracion: "declarado", evidencias: ["EV-004"] },
  { id: "R-07", de: "S-07", a: "S-09", etiqueta: "Inspección y detección", corroboracion: "pendiente", evidencias: ["EV-005", "EV-006"] },
  { id: "R-08", de: "S-08", a: "S-01", etiqueta: "Detención · septiembre", corroboracion: "pendiente", evidencias: ["EV-008"] },
  { id: "R-09", de: "S-02", a: "S-05", etiqueta: "Contrata el traslado", corroboracion: "pendiente", evidencias: ["EV-003"] },
  { id: "R-10", de: "S-02", a: "S-06", etiqueta: "Contrata el despacho", corroboracion: "pendiente", evidencias: ["EV-004"] },
];

export function sujetoPorId(id: string) {
  return SUJETOS.find((s) => s.id === id);
}

// ─────────────────────────────── Testimonios ───────────────────────────────

export type Testimonio = {
  id: string;
  testigo: string;
  calidad: string;
  resumen: string;
  /** Puntos clave de la declaración. */
  puntos?: string[];
  /** Archivo en /public/testimonios (PDF, imagen, audio o video). */
  archivo?: string;
  acontecimientos: string[];
  /** Sujeto que declara (id de SUJETOS), si aplica. */
  sujeto?: string;
  pendiente?: boolean;
};

/** Espacios para los 6 testimonios del equipo. Sustituir por los reales. */
export const TESTIMONIOS: Testimonio[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `T-0${n}`,
  testigo: `Testimonio ${n} (por registrar)`,
  calidad: "Testigo",
  resumen: "",
  acontecimientos: [],
  pendiente: true,
}));

export const TOTAL_TESTIMONIOS = TESTIMONIOS.length;

export function testimonioPorId(id: string) {
  return TESTIMONIOS.find((t) => t.id === id);
}

// ─────────────────────────── Matriz probatoria ───────────────────────────

export type Proposicion = {
  id: string;
  hecho: string;
  /** Qué debe acreditar la Fiscalía. */
  elemento: string;
  acontecimientos: string[];
  evidencias: string[];
  testimonios: string[];
};

/** Proposiciones fácticas que la Fiscalía busca acreditar ante el jurado. */
export const PROPOSICIONES: Proposicion[] = [
  { id: "P-01", hecho: "Se adquirieron 2 toneladas de plantas jóvenes de agave azul en Arandas, Jalisco, el 5 de agosto.", elemento: "Existencia del objeto material y de la operación", acontecimientos: ["AC-01"], evidencias: ["EV-001", "EV-002"], testimonios: [] },
  { id: "P-02", hecho: "La compra se realizó por cuenta de la empresa de Jonathan.", elemento: "Vínculo entre la operación y el acusado", acontecimientos: ["AC-01"], evidencias: ["EV-001"], testimonios: [] },
  { id: "P-03", hecho: "El cargamento se trasladó por tierra al puerto de Manzanillo.", elemento: "Ejecución del envío (tramo terrestre)", acontecimientos: ["AC-02"], evidencias: ["EV-003"], testimonios: [] },
  { id: "P-04", hecho: "El cargamento se despachó y embarcó por mar con destino a China.", elemento: "Ejecución del envío (exportación)", acontecimientos: ["AC-03"], evidencias: ["EV-004"], testimonios: [] },
  { id: "P-05", hecho: "La autoridad aduanera de China detectó el cargamento tras marcarlo como sospechoso.", elemento: "Destino y resultado del envío", acontecimientos: ["AC-04"], evidencias: ["EV-005", "EV-006"], testimonios: [] },
  { id: "P-06", hecho: "Jonathan dirigió y autorizó la operación aunque no estuvo presente en la firma ni en el despacho.", elemento: "Responsabilidad y conocimiento del acusado", acontecimientos: ["AC-01", "AC-03"], evidencias: ["EV-007"], testimonios: [] },
  { id: "P-07", hecho: "El propósito del envío era producir tequila fuera de México.", elemento: "Finalidad de la conducta", acontecimientos: ["AC-03", "AC-04"], evidencias: ["EV-007", "EV-008"], testimonios: [] },
];

export type Solidez = "solida" | "parcial" | "por-vincular";

/** Solidez calculada a partir de cuántas pruebas vinculadas ya están registradas. */
export function solidez(p: Proposicion): { estado: Solidez; registradas: number; total: number } {
  const ev = p.evidencias.map(evidenciaPorId).filter((e): e is Evidencia => !!e);
  const ts = p.testimonios.map(testimonioPorId).filter((t): t is Testimonio => !!t);
  const total = ev.length + ts.length;
  const registradas = ev.filter((e) => !e.pendiente).length + ts.filter((t) => !t.pendiente).length;
  const estado: Solidez = registradas === 0 ? "por-vincular" : registradas >= 2 && registradas === total ? "solida" : "parcial";
  return { estado, registradas, total };
}

export function documentosEnCategoria(cat: CategoriaId) {
  if (cat === "testimonios") return TESTIMONIOS.length;
  return EVIDENCIAS.filter((e) => e.categoria === cat).length;
}

/** Coordenadas solo de lugares conocidos. China y Alemania: zona aproximada del país. */
export const LUGARES = {
  arandas: { nombre: "Arandas, Jalisco", coord: [20.7058, -102.3463] as [number, number] },
  manzanillo: { nombre: "Manzanillo, Colima", coord: [19.0522, -104.3158] as [number, number] },
  china: { nombre: "China", coord: [33, -256] as [number, number], pendiente: true },
  alemania: { nombre: "Alemania", coord: [51, -350] as [number, number], pendiente: true },
};
