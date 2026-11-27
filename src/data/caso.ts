/**
 * Datos locales del expediente (material ficticio para simulación académica).
 * Fuente: "Expediente del caso — Guía de la Fiscalía" y las pruebas P-01 a P-19 del equipo.
 */

export type Corroboracion = "documentado" | "declarado" | "pendiente";

export const CASO = {
  expediente: "ACS-2026-001",
  causa: "Causa penal 214/2026",
  carpeta: "FED/COL/MZO/0002417/2026",
  nombre: "Operación Agave",
  caso: "«El Agave Azul»",
  partes: "Ministerio Público de la Federación vs. Jonathan Ming",
  subtitulo: "Soborno, certificado falso y exportación ilícita de agave azul.",
  institucion: "Fiscalía General de la República",
  fiscalia: "Fiscalía Especializada en Investigación de Operaciones Internacionales",
  sistema: "Sistema de Gestión de Expedientes",
  acusado: "Jonathan Ming",
  acusadoCorto: "Jonathan",
  apertura: "6 sep 2026",
  estado: "En juicio oral",
  paises: [
    { codigo: "MX", nombre: "México" },
    { codigo: "CN", nombre: "China" },
    { codigo: "DE", nombre: "Alemania" },
  ],
  material: "2,000 kg de hijuelos de agave azul (≈800 plantas, 180 huacales)",
  teoria:
    "Jonathan Ming intentó comprar a una inspectora honesta. Cuando ella dijo que no, la amenazó y falsificó su firma. Nunca tocó el agave, pero cada paso lo ordenó y lo pagó él.",
  peticion:
    "La Fiscalía solicita al jurado que declare a Jonathan Ming responsable de cohecho y amenazas como autor directo, y de falsificación, uso de documento falso y contrabando como autor mediato: nunca tocó el agave, pero cada paso lo ordenó y lo pagó él.",
  resumen:
    "Jonathan Ming, ciudadano chino y presidente de Fa-Yo-Kong Group, un conglomerado valuado en 2,000 millones de dólares, planeó producir “tequila” en China. A través de su filial mexicana compró 2 toneladas de hijuelos de agave azul en Arandas, Jalisco, el 5 de agosto de 2026. Esa misma noche ofreció dinero por WhatsApp a la inspectora fitosanitaria Silvana Madrigal para no revisar el origen del agave; ella se negó y él la amenazó. Entonces pagó $85,000 a un gestor para fabricar un certificado fitosanitario falso con el nombre de Silvana. El contenedor zarpó de Manzanillo el 10 de agosto; en el puerto de Qinzhou, China, la aduana descubrió agave azul infestado de picudo. Jonathan ordenó borrar todo, compró un boleto solo de ida y fue detenido en Fráncfort, Alemania, el 20 de septiembre de 2026.",
} as const;

// ─────────────────────────────── Lugares ───────────────────────────────

/**
 * Coordenadas para el mapa. Las longitudes de Asia y Europa se expresan "hacia el oeste"
 * (restando 360°) para que la ruta cruce el Pacífico de forma continua.
 */
export const LUGARES = {
  arandas: { nombre: "Arandas, Jalisco", detalle: "Predio «El Mezquital»", coord: [20.7058, -102.3463] as [number, number], pais: "MX" },
  manzanillo: { nombre: "Manzanillo, Colima", detalle: "Puerto y OISA", coord: [19.0522, -104.3158] as [number, number], pais: "MX" },
  qinzhou: { nombre: "Puerto de Qinzhou", detalle: "Guangxi, China", coord: [21.95, 108.62 - 360] as [number, number], pais: "CN" },
  shenzhen: { nombre: "Shenzhen", detalle: "Sede de Fa-Yo-Kong Group", coord: [22.54, 114.06 - 360] as [number, number], pais: "CN" },
  frankfurt: { nombre: "Fráncfort del Meno", detalle: "Alemania", coord: [50.11, 8.68 - 360] as [number, number], pais: "DE" },
} as const;
export type LugarId = keyof typeof LUGARES;

/** Encuadre del mapa para cada "sitio" de un acontecimiento. */
export type Sitio = LugarId | "ruta" | "pacifico";

// ───────────────────────────── Acontecimientos ─────────────────────────────

export type IconoAcontecimiento =
  | "empresa" | "documento" | "mensaje" | "dinero" | "agave" | "camion" | "barco" | "inspeccion" | "avion" | "detencion";

export type Acontecimiento = {
  id: string;
  fecha: string;
  hora?: string;
  fechaExacta: boolean;
  titulo: string;
  lugar: string;
  descripcion: string;
  corroboracion: Corroboracion;
  evidencias: string[];
  testimonios?: string[];
  icono: IconoAcontecimiento;
  bandera?: "MX" | "CN" | "DE";
  /** Acontecimiento principal: aparece en el dashboard, el mapa y la presentación. */
  clave?: boolean;
  sitio?: Sitio;
};

export const ACONTECIMIENTOS: Acontecimiento[] = [
  { id: "AC-01", fecha: "15 mar 2021", fechaExacta: true, titulo: "Se constituye Fa-Yo-Kong de México", lugar: "Manzanillo, Colima", icono: "empresa", bandera: "MX",
    descripcion: "Se crea la filial mexicana (RFC FYK210315K47). Exporta legalmente limón, aguacate y mango a Asia, actividad que después le sirvió de pantalla.",
    corroboracion: "documentado", evidencias: ["P-18"] },
  { id: "AC-02", fecha: "28 abr 2026", fechaExacta: true, titulo: "Se entrega el plan «Proyecto Azul»", lugar: "Shenzhen, China", icono: "documento", bandera: "CN",
    descripcion: "Zhou Haitao, director de Nuevos Negocios, entrega el plan para plantar agave azul en Guangxi y vender “tequila” con la marca 蓝龙 / BLUE DRAGON. El plan propone declarar el agave como planta ornamental.",
    corroboracion: "documentado", evidencias: ["P-14"] },
  { id: "AC-03", fecha: "12 may 2026", fechaExacta: true, titulo: "Jonathan aprueba el Proyecto Azul", lugar: "Shenzhen, China", icono: "mensaje", bandera: "CN", clave: true, sitio: "shenzhen",
    descripcion: "Por correo, Jonathan aprueba comprar 2 toneladas de agave azul en Jalisco y declararlo como “planta ornamental”: «Este asunto solo lo conocemos nosotros tres y Héctor».",
    corroboracion: "documentado", evidencias: ["P-11", "P-14"] },
  { id: "AC-04", fecha: "2 jun 2026", fechaExacta: true, titulo: "Consejo presidido por Jonathan", lugar: "Manzanillo, Colima", icono: "empresa", bandera: "MX",
    descripcion: "Jonathan preside el Consejo de Fa-Yo-Kong de México: otorga poder a Héctor Ruvalcaba, aprueba el proyecto y fija que todo pago mayor a $10,000 requiere su autorización.",
    corroboracion: "documentado", evidencias: ["P-18"], testimonios: ["T-02"] },
  { id: "AC-05", fecha: "18 jun – 15 jul 2026", fechaExacta: false, titulo: "Marca, terreno y alambiques en China", lugar: "Nanning, Guangxi · China", icono: "documento", bandera: "CN",
    descripcion: "Guangxi Fa-Yo-Kong solicita la marca 蓝龙 para “tequila” (龙舌兰酒), renta 20 hectáreas y compra alambiques para la producción.",
    corroboracion: "documentado", evidencias: ["P-15", "P-16"] },
  { id: "AC-06", fecha: "24 jul 2026", fechaExacta: true, titulo: "Primer intento de soborno a la inspectora", lugar: "Manzanillo, Colima", icono: "dinero", bandera: "MX",
    descripcion: "Héctor Ruvalcaba ofrece a la inspectora Silvana Madrigal una compensación para que el agave salga sin revisión. Ella se niega.",
    corroboracion: "declarado", evidencias: ["P-19"], testimonios: ["T-01"] },
  { id: "AC-07", fecha: "30–31 jul 2026", fechaExacta: true, titulo: "Jonathan pide el número de la inspectora", lugar: "WeChat · Héctor ↔ Jonathan", icono: "mensaje",
    descripcion: "Héctor informa que la inspectora se negó. Jonathan responde: «Send me her number. I will talk to her myself» y exige que sea agave azul auténtico.",
    corroboracion: "documentado", evidencias: ["P-11"] },
  { id: "AC-08", fecha: "3 ago 2026", fechaExacta: true, titulo: "Videollamada: «Pay whatever is needed»", lugar: "Junta semanal de finanzas", icono: "mensaje",
    descripcion: "Con la contadora Alejandra Ríos presente, Jonathan le dice a Héctor: «The plants must pass the port. Pay whatever is needed.»",
    corroboracion: "declarado", evidencias: [], testimonios: ["T-02"] },
  { id: "AC-09", fecha: "5 ago 2026", hora: "10:22", fechaExacta: true, titulo: "Compra del agave en Arandas", lugar: "Arandas, Jalisco · México", icono: "agave", bandera: "MX", clave: true, sitio: "arandas",
    descripcion: "Héctor firma la compra de 2 toneladas de hijuelos de agave azul del predio «El Mezquital» por $40,000. Jonathan autoriza el primer pago de $20,000 (usuario JMING).",
    corroboracion: "documentado", evidencias: ["P-01", "P-12"], testimonios: ["T-02"] },
  { id: "AC-10", fecha: "5 ago 2026", hora: "21:32–21:47", fechaExacta: true, titulo: "Jonathan ofrece dinero y amenaza a la inspectora", lugar: "WhatsApp · +86 135 2876 4410", icono: "mensaje", bandera: "MX", clave: true, sitio: "manzanillo",
    descripcion: "Jonathan escribe personalmente a Silvana: le ofrece «una cantidad extra de dinero» para no revisar el origen del agave. Ella se niega y él responde: «Si no colaboras, esto se va a poner peor para ti».",
    corroboracion: "documentado", evidencias: ["P-09", "P-11", "P-19"], testimonios: ["T-01"] },
  { id: "AC-11", fecha: "5 ago 2026", hora: "21:58–22:07", fechaExacta: true, titulo: "«Do it the other way»: plan B", lugar: "WeChat · Jonathan → Héctor", icono: "mensaje",
    descripcion: "«The inspector refused again. Do it the other way.» Héctor propone un certificado falso con el nombre y la firma de Silvana por $85,000. Jonathan: «Approved… Call it consulting».",
    corroboracion: "documentado", evidencias: ["P-11"] },
  { id: "AC-12", fecha: "6 ago 2026", hora: "07:12–08:31", fechaExacta: true, titulo: "La inspectora reporta el soborno", lugar: "OISA Manzanillo", icono: "documento", bandera: "MX",
    descripcion: "Silvana bloquea a Jonathan y reporta el intento de soborno y la amenaza a su jefe (queja interna QI-OISA-MZO-2026-014).",
    corroboracion: "documentado", evidencias: ["P-10", "P-09"], testimonios: ["T-01"] },
  { id: "AC-13", fecha: "6 ago 2026", hora: "16:10–22:40", fechaExacta: true, titulo: "Traslado terrestre a Manzanillo", lugar: "Arandas → Manzanillo · México", icono: "camion", bandera: "MX", clave: true, sitio: "ruta",
    descripcion: "El camión de Transportes Altos de Arandas lleva 2,270 kg brutos en 180 huacales. La carta porte describe la carga como «agave azul».",
    corroboracion: "documentado", evidencias: ["P-02"] },
  { id: "AC-14", fecha: "7 ago 2026", hora: "02:13–11:20", fechaExacta: true, titulo: "Pago de $85,000 al falsificador", lugar: "Banca electrónica · ERP", icono: "dinero",
    descripcion: "Jonathan autoriza el pago por excepción a las 02:13. A las 11:06 sale el SPEI de $85,000 al gestor Marco Antonio Salcido Ortega, registrado como «asesoría técnica fitosanitaria».",
    corroboracion: "documentado", evidencias: ["P-08", "P-13"], testimonios: ["T-02"] },
  { id: "AC-15", fecha: "9 ago 2026", hora: "09:14–13:42", fechaExacta: true, titulo: "Certificado falso y desaduanamiento", lugar: "Puerto de Manzanillo", icono: "documento", bandera: "MX",
    descripcion: "Silvana inspecciona 8 contenedores, ninguno de agave, y usa el folio E-26-0091733 para limón a Japón. Aparece un certificado falso con ese folio para el agave; el pedimento lo declara «Agave americana» ornamental y obtiene semáforo verde.",
    corroboracion: "documentado", evidencias: ["P-04", "P-10", "P-03"], testimonios: ["T-01"] },
  { id: "AC-16", fecha: "10 ago 2026", fechaExacta: true, titulo: "Zarpa el MV Pacific Lotus", lugar: "Manzanillo → Qinzhou", icono: "barco", clave: true, sitio: "pacifico",
    descripcion: "El contenedor PLTU 482917-3 sale rumbo a China en el MV Pacific Lotus, viaje 26W33, con el certificado falso.",
    corroboracion: "documentado", evidencias: ["P-03"] },
  { id: "AC-17", fecha: "3–4 sep 2026", fechaExacta: true, titulo: "Retención en el puerto de Qinzhou", lugar: "Qinzhou, Guangxi · China", icono: "inspeccion", bandera: "CN", clave: true, sitio: "qinzhou",
    descripcion: "La aduana descubre que el “Agave americana ornamental” es agave azul con picudo y retiene el contenedor. Jonathan ordena borrar todo.",
    corroboracion: "documentado", evidencias: ["P-05", "P-07", "P-11"] },
  { id: "AC-18", fecha: "5 sep 2026", hora: "09:58–10:42", fechaExacta: true, titulo: "Boleto de huida y póliza borrada", lugar: "Shenzhen · Manzanillo", icono: "avion",
    descripcion: "Se compra un boleto solo de ida Fráncfort–Dubái–Nom Pen. Alejandra imprime la póliza E-0814 a las 09:58; Héctor la borra del sistema a las 10:42.",
    corroboracion: "documentado", evidencias: ["P-17A", "P-13"], testimonios: ["T-02"] },
  { id: "AC-19", fecha: "6 sep 2026", hora: "10:30", fechaExacta: true, titulo: "Denuncia de la inspectora", lugar: "FGR · Manzanillo", icono: "documento", bandera: "MX",
    descripcion: "Silvana Madrigal presenta su denuncia ante el Ministerio Público de la Federación y entrega voluntariamente su teléfono.",
    corroboracion: "documentado", evidencias: ["P-19", "P-09"], testimonios: ["T-01"] },
  { id: "AC-20", fecha: "8 sep 2026", fechaExacta: true, titulo: "Informe de plagas", lugar: "Centro Técnico · Aduana de Qinzhou", icono: "inspeccion", bandera: "CN",
    descripcion: "Se identifican picudo del agave vivo (Scyphophorus acupunctatus), Fusarium y Pectobacterium: un riesgo ambiental real.",
    corroboracion: "documentado", evidencias: ["P-07"] },
  { id: "AC-21", fecha: "12 sep 2026", fechaExacta: true, titulo: "Notificación Roja de Interpol", lugar: "Interpol", icono: "documento",
    descripcion: "Se emite la Notificación Roja para la localización y detención de Jonathan Ming.",
    corroboracion: "documentado", evidencias: ["P-17B"] },
  { id: "AC-22", fecha: "20 sep 2026", hora: "07:40", fechaExacta: true, titulo: "Detención de Jonathan en Fráncfort", lugar: "Fráncfort del Meno · Alemania", icono: "detencion", bandera: "DE", clave: true, sitio: "frankfurt",
    descripcion: "La Policía de Hesse detiene a Jonathan en el hotel Mainufer Residenz, un día antes de su vuelo, y asegura su teléfono iPhone 16 Pro.",
    corroboracion: "documentado", evidencias: ["P-17B"] },
  { id: "AC-23", fecha: "24 sep 2026", fechaExacta: true, titulo: "Cateo y detención de Héctor", lugar: "Bodega 3 · Manzanillo", icono: "detencion", bandera: "MX",
    descripcion: "En el cateo de la bodega, Alejandra entrega la póliza impresa. Héctor Ruvalcaba es detenido y se reserva su derecho a declarar.",
    corroboracion: "documentado", evidencias: ["P-13"], testimonios: ["T-02"] },
  { id: "AC-24", fecha: "25 sep 2026", fechaExacta: true, titulo: "Dictamen de ADN: agave azul", lugar: "FGR · Ciudad de México", icono: "inspeccion", bandera: "MX",
    descripcion: "20 de 20 muestras son Agave tequilana Weber var. azul, compatibles con las plantas de «El Mezquital», Arandas.",
    corroboracion: "documentado", evidencias: ["P-06"] },
  { id: "AC-25", fecha: "26 sep 2026", fechaExacta: true, titulo: "Detención del gestor", lugar: "Manzanillo, Colima", icono: "detencion", bandera: "MX",
    descripcion: "Es detenido Marco Antonio Salcido Ortega, quien fabricó el certificado falso. Se reserva su derecho a declarar.",
    corroboracion: "declarado", evidencias: [] },
  { id: "AC-26", fecha: "6 oct 2026", fechaExacta: true, titulo: "Dictamen del teléfono de Jonathan", lugar: "FGR · Ciudad de México", icono: "documento",
    descripcion: "La extracción forense del iPhone de Jonathan confirma los mensajes a Silvana y recupera los mensajes borrados de WeChat con Héctor.",
    corroboracion: "documentado", evidencias: ["P-11"] },
];

/** Acontecimientos principales (dashboard, mapa y presentación). */
export const ACONTECIMIENTOS_CLAVE = ACONTECIMIENTOS.filter((a) => a.clave);

// ─────────────────────────────── Evidencias ───────────────────────────────

export type CategoriaId =
  | "corporativa" | "comercial" | "transporte" | "fitosanitaria" | "comunicaciones" | "periciales" | "china" | "actuaciones" | "testimonios";

export type EstadoEvidencia = "revisado" | "en-revision" | "sin-archivos";

export const CATEGORIAS: { id: CategoriaId; codigo: string; nombre: string; estado: EstadoEvidencia }[] = [
  { id: "corporativa", codigo: "CAT-01", nombre: "Documentación Corporativa", estado: "revisado" },
  { id: "comercial", codigo: "CAT-02", nombre: "Comercial y Financiera", estado: "revisado" },
  { id: "transporte", codigo: "CAT-03", nombre: "Transporte y Aduanas", estado: "revisado" },
  { id: "fitosanitaria", codigo: "CAT-04", nombre: "Certificación Fitosanitaria", estado: "revisado" },
  { id: "comunicaciones", codigo: "CAT-05", nombre: "Comunicaciones", estado: "revisado" },
  { id: "periciales", codigo: "CAT-06", nombre: "Informes Periciales", estado: "revisado" },
  { id: "china", codigo: "CAT-07", nombre: "Operaciones en China", estado: "revisado" },
  { id: "actuaciones", codigo: "CAT-08", nombre: "Actuaciones y Huida", estado: "revisado" },
  { id: "testimonios", codigo: "CAT-09", nombre: "Testimonios", estado: "revisado" },
];

/** Etapas estándar de la cadena de custodia. */
export const ETAPAS_CUSTODIA = [
  { id: "obtencion", nombre: "Obtención / aseguramiento" },
  { id: "embalaje", nombre: "Embalaje y sellado" },
  { id: "traslado", nombre: "Traslado" },
  { id: "recepcion", nombre: "Recepción y registro" },
  { id: "analisis", nombre: "Análisis / dictamen" },
  { id: "resguardo", nombre: "Resguardo" },
] as const;
export type EtapaCustodia = (typeof ETAPAS_CUSTODIA)[number]["id"];

export type RegistroCustodia = {
  etapa: EtapaCustodia;
  fecha?: string;
  responsable: string;
  lugar?: string;
  nota?: string;
};

export type Evidencia = {
  id: string;
  nombre: string;
  categoria: CategoriaId;
  /** Qué demuestra. */
  descripcion: string;
  /** Emisor u origen del documento. */
  fuente: string;
  /** Quién la presenta en juicio. */
  presenta: string;
  folio?: string;
  fecha: string;
  estado: EstadoEvidencia;
  /** Archivo en /public/evidencias (PDF o imagen). */
  archivo?: string;
  archivos?: string[];
  sujetos?: string[];
  custodia?: RegistroCustodia[];
  /** Prueba especialmente importante para el alegato. */
  destacada?: boolean;
  pendiente?: boolean;
};

const ALEJANDRA = "C.P. Alejandra Ríos (testigo 2)";
const SILVANA = "Ing. Silvana Madrigal (testigo 1)";
const DOCUMENTAL = "Prueba documental (abogados)";

type EvidenciaBase = Omit<Evidencia, "estado" | "archivo"> & Partial<Pick<Evidencia, "estado" | "archivo">>;

const BASE: EvidenciaBase[] = [
  { id: "P-01", nombre: "Contrato de compraventa de agave", categoria: "comercial", fecha: "5 ago 2026", folio: "RLM-2026-014",
    fuente: "José Refugio Navarro Hernández y Fa-Yo-Kong de México", presenta: ALEJANDRA, sujetos: ["S-12", "S-07", "S-03"],
    descripcion: "Compra de 2 toneladas de hijuelos de agave AZUL (Agave tequilana Weber var. azul) del predio «El Mezquital» por $40,000. El vendedor advierte que Arandas es zona bajo control por picudo; incluye cláusula de confidencialidad." },
  { id: "P-02", nombre: "Carta porte CFDI", categoria: "transporte", fecha: "6 ago 2026", folio: "CP-2214",
    fuente: "Transportes Altos de Arandas, S.A. de C.V.", presenta: DOCUMENTAL, sujetos: ["S-03", "S-15"],
    descripcion: "Ruta Arandas → Manzanillo. Describe la carga como «agave azul»: 2,270 kg brutos en 180 huacales." },
  { id: "P-03", nombre: "Pedimento de exportación", categoria: "transporte", fecha: "9 ago 2026", folio: "26 16 3456 6004521",
    fuente: "Aduana de Manzanillo, Colima", presenta: DOCUMENTAL, sujetos: ["S-03", "S-15"],
    descripcion: "Declaración falsa: «Agave americana, ornamental, de Comala, Colima». Semáforo verde y desaduanamiento libre. Contenedor PLTU 482917-3, MV Pacific Lotus." },
  { id: "P-04", nombre: "Certificado fitosanitario (FALSO)", categoria: "fitosanitaria", fecha: "9 ago 2026", folio: "E-26-0091733", destacada: true,
    fuente: "Documento apócrifo a nombre de SENASICA", presenta: SILVANA, sujetos: ["S-05", "S-08", "S-15"],
    descripcion: "Certificado falsificado con el nombre y una firma falsa de Silvana Madrigal. Especie, origen y «libre de picudo» son falsos. El folio real correspondía a un embarque de limón a Japón." },
  { id: "P-05", nombre: "Resolución de retención de la Aduana de Qinzhou", categoria: "china", fecha: "3–4 sep 2026", folio: "钦关缉扣字〔2026〕第0193号",
    fuente: "Aduana de Qinzhou, República Popular China (traducción certificada)", presenta: DOCUMENTAL, sujetos: ["S-13", "S-04", "S-15"],
    descripcion: "China descubre que el cargamento declarado como Agave americana ornamental es agave azul con plagas y lo retiene. Se toman 23 plantas como muestra.",
    custodia: [
      { etapa: "obtencion", fecha: "3 sep 2026", responsable: "Aduana de Qinzhou", lugar: "Qinzhou, China", nota: "23 plantas seleccionadas al azar del contenedor PLTU 482917-3." },
      { etapa: "embalaje", fecha: "3 sep 2026", responsable: "Aduana de Qinzhou", nota: "Precintadas con los sellos QZ-0903-01 a QZ-0903-23." },
      { etapa: "traslado", responsable: "Aduana de Qinzhou", nota: "Remitidas al Centro Técnico de la Aduana para identificación de plagas y especie." },
    ] },
  { id: "P-06", nombre: "Dictamen de genética forense (ADN)", categoria: "periciales", fecha: "25 sep 2026", folio: "FGR-CGSP-GEN-2026-04417", destacada: true,
    fuente: "FGR · Servicios Periciales, Genética Forense", presenta: DOCUMENTAL, sujetos: ["S-15", "S-12"],
    descripcion: "20 de 20 muestras son Agave tequilana Weber var. azul, compatibles con las plantas de «El Mezquital», Arandas.",
    custodia: [
      { etapa: "obtencion", fecha: "3 sep 2026", responsable: "Aduana de Qinzhou", nota: "Muestras de tejido foliar rotuladas QZ-0903-01 a QZ-0903-20." },
      { etapa: "embalaje", responsable: "Aduana de Qinzhou", nota: "Sobres de papel con gel de sílice, con sellos de la Aduana de Qinzhou." },
      { etapa: "traslado", fecha: "21 sep 2026", responsable: "Asistencia jurídica internacional", nota: "Envío de China a México." },
      { etapa: "recepcion", fecha: "21 sep 2026, 10:35 h", responsable: "FGR · Genética Forense", nota: "Embalaje íntegro. Registro CC-FGR-2026-118342." },
      { etapa: "analisis", fecha: "25 sep 2026", responsable: "FGR · Genética Forense", lugar: "Ciudad de México", nota: "Dictamen FGR-CGSP-GEN-2026-04417." },
    ] },
  { id: "P-07", nombre: "Reporte de plagas", categoria: "periciales", fecha: "8 sep 2026", folio: "QZTC-2026-ZW-1187",
    fuente: "Centro Técnico de la Aduana de Qinzhou", presenta: DOCUMENTAL, sujetos: ["S-13", "S-15"],
    descripcion: "Picudo del agave vivo (Scyphophorus acupunctatus), Fusarium y Pectobacterium: riesgo ambiental real.",
    custodia: [
      { etapa: "obtencion", fecha: "3 sep 2026", responsable: "Aduana de Qinzhou", nota: "23 plántulas con raíz del contenedor PLTU 482917-3." },
      { etapa: "embalaje", fecha: "3 sep 2026", responsable: "Aduana de Qinzhou", nota: "Sellos QZ-0903-01 a QZ-0903-23." },
      { etapa: "recepcion", fecha: "4 sep 2026", responsable: "Centro Técnico, Aduana de Qinzhou" },
      { etapa: "analisis", fecha: "8 sep 2026", responsable: "Centro Técnico, Aduana de Qinzhou", nota: "Informe QZTC-2026-ZW-1187." },
    ] },
  { id: "P-08", nombre: "Transferencia de $85,000 al falsificador", categoria: "comercial", fecha: "7 ago 2026", folio: "0708261106-512094", destacada: true,
    fuente: "Banca empresarial de Fa-Yo-Kong de México", presenta: ALEJANDRA, sujetos: ["S-01", "S-03", "S-08"],
    descripcion: "SPEI de $85,000 al gestor Marco Antonio Salcido Ortega, quien fabricó el certificado falso. Autorizado por Jonathan con su usuario JMING." },
  { id: "P-09", nombre: "Mensajes de Jonathan a la inspectora (WhatsApp)", categoria: "comunicaciones", fecha: "22 sep 2026", folio: "FGR-CGSP-INF-2026-03188", destacada: true,
    fuente: "FGR · Informática forense (teléfono de la denunciante)", presenta: SILVANA, sujetos: ["S-01", "S-05"],
    archivos: ["/evidencias/P-09-captura.png"],
    descripcion: "Conversación del 5 de agosto (21:32–21:47) desde +86 135 2876 4410: Jonathan le ofrece «una cantidad extra de dinero» y, cuando ella se niega, la amenaza: «Si no colaboras, esto se va a poner peor para ti».",
    custodia: [
      { etapa: "obtencion", fecha: "6 sep 2026", responsable: "Ing. Silvana Madrigal Regalado", lugar: "FGR, Manzanillo", nota: "Entrega voluntaria de su teléfono Samsung Galaxy A54 al presentar la denuncia, con consentimiento por escrito." },
      { etapa: "recepcion", fecha: "7 sep 2026, 09:40 h", responsable: "FGR · Servicios Periciales", nota: "Embalaje íntegro. Registro CC-FGR-2026-116902." },
      { etapa: "analisis", fecha: "22 sep 2026", responsable: "FGR · Informática y Telecomunicaciones", nota: "Extracción lógica completa con bloqueador de escritura. SHA-256 9f2c4e81…5b9c7d04." },
    ] },
  { id: "P-10", nombre: "Bitácora de inspecciones OISA y constancia", categoria: "fitosanitaria", fecha: "9 ago 2026", folio: "QI-OISA-MZO-2026-014",
    fuente: "SENASICA · OISA Manzanillo (certificada por Ing. Octavio Lara Cisneros)", presenta: SILVANA, sujetos: ["S-05", "S-11"],
    descripcion: "El contenedor de agave nunca fue inspeccionado; el folio E-26-0091733 era de otro embarque. Constancia de que Silvana reportó el soborno a su jefe el 6 de agosto." },
  { id: "P-11", nombre: "Mensajes y correo de Jonathan (su teléfono)", categoria: "comunicaciones", fecha: "6 oct 2026", folio: "FGR-CGSP-INF-2026-03311", destacada: true,
    fuente: "FGR · Informática forense (teléfono del imputado)", presenta: DOCUMENTAL, sujetos: ["S-01", "S-07", "S-09", "S-10"],
    descripcion: "Aprueba el Proyecto Azul (12 may); tras la negativa ordena «Do it the other way» y aprueba el certificado falso: «Approved… Call it consulting»; después ordena borrar todo. Los mensajes de WeChat fueron recuperados tras ser eliminados.",
    custodia: [
      { etapa: "obtencion", fecha: "20 sep 2026", responsable: "Policía del Estado de Hesse", lugar: "Fráncfort del Meno, Alemania", nota: "Aseguramiento del iPhone 16 Pro (IMEI 356204187729415) durante la detención." },
      { etapa: "embalaje", fecha: "20 sep 2026", responsable: "Policía del Estado de Hesse", nota: "Bolsa de seguridad HE-FFM-0920-0031." },
      { etapa: "traslado", fecha: "1 oct 2026", responsable: "Asistencia jurídica internacional", nota: "Entrega a la FGR (MLA-DE-MX-2026-0447)." },
      { etapa: "recepcion", responsable: "FGR · Servicios Periciales", nota: "Bolsa íntegra a la recepción. Registro CC-FGR-2026-121334." },
      { etapa: "analisis", fecha: "6 oct 2026", responsable: "FGR · Informática y Telecomunicaciones", nota: "Extracción completa y recuperación de registros eliminados de WeChat. SHA-256 4b8e2f1a…2d8f1c95." },
    ] },
  { id: "P-12", nombre: "Transferencia de $20,000 por la compra", categoria: "comercial", fecha: "5 ago 2026", folio: "0805261022-447812",
    fuente: "Banca empresarial de Fa-Yo-Kong de México", presenta: ALEJANDRA, sujetos: ["S-01", "S-03", "S-12"],
    descripcion: "Primer pago de la compra del agave (10:22 h), autorizado por Jonathan." },
  { id: "P-13", nombre: "Póliza contable E-0814", categoria: "comercial", fecha: "7 ago 2026", folio: "E-0814", destacada: true,
    fuente: "ERP de Fa-Yo-Kong de México", presenta: ALEJANDRA, sujetos: ["S-01", "S-06", "S-07", "S-08"],
    descripcion: "Los $85,000 al falsificador disfrazados de «asesoría técnica fitosanitaria», sin factura ni contrato; Jonathan los autoriza por excepción. Héctor borró la póliza del sistema, pero la contadora ya la había impreso.",
    custodia: [
      { etapa: "obtencion", fecha: "5 sep 2026, 09:58 h", responsable: "C.P. Alejandra Ríos Villalobos (usuario arios)", lugar: "Manzanillo", nota: "Impresión del ERP con su bitácora de autorizaciones, antes de que Héctor la eliminara (10:42 h)." },
      { etapa: "recepcion", fecha: "24 sep 2026", responsable: "Policía Federal Ministerial", lugar: "Calle Ficus 418, Bodega 3, Manzanillo", nota: "Entrega voluntaria durante la diligencia de cateo." },
    ] },
  { id: "P-14", nombre: "Plan «Proyecto Azul»", categoria: "corporativa", fecha: "28 abr 2026", folio: "Versión 2.1",
    fuente: "Fa-Yo-Kong Group · Dirección de Nuevos Negocios (Shenzhen)", presenta: ALEJANDRA, sujetos: ["S-02", "S-10", "S-01"],
    descripcion: "Motivo: producir «tequila» en China con la marca 蓝龙 / BLUE DRAGON y ocultar el agave como planta ornamental. Unas 800 plantas madre para llegar a 160,000." },
  { id: "P-15", nombre: "Solicitud de marca en China", categoria: "china", fecha: "18 jun 2026", folio: "78452116",
    fuente: "Administración Nacional de Propiedad Intelectual de China (CNIPA)", presenta: DOCUMENTAL, sujetos: ["S-04"],
    descripcion: "Guangxi Fa-Yo-Kong solicita la marca 蓝龙 para “tequila” (龙舌兰酒)." },
  { id: "P-16", nombre: "Terreno y alambiques en China", categoria: "china", fecha: "3 jul 2026", folio: "WM-SQ-2026-031",
    fuente: "Contratos obtenidos por asistencia jurídica internacional (traducción)", presenta: DOCUMENTAL, sujetos: ["S-04"],
    descripcion: "Renta de 20 hectáreas en Wuming, Nanning, y compra de alambiques: preparación de la producción." },
  { id: "P-17A", nombre: "Boleto de avión solo de ida", categoria: "actuaciones", fecha: "5 sep 2026", folio: "PNR QX7M4K",
    fuente: "Orient Star Travel (Shenzhen) Co., Ltd.", presenta: DOCUMENTAL, sujetos: ["S-01"],
    descripcion: "Huida tras la retención: boleto solo de ida Fráncfort → Dubái → Nom Pen, comprado horas después de ordenar borrar todo." },
  { id: "P-17B", nombre: "Informe de detención en Alemania", categoria: "actuaciones", fecha: "20 sep 2026", folio: "ZK50-2026-ST-08812",
    fuente: "Policía del Estado de Hesse, Fráncfort (traducción)", presenta: DOCUMENTAL, sujetos: ["S-01", "S-14"],
    descripcion: "Detención provisional con fines de extradición (07:40 h, hotel Mainufer Residenz) y aseguramiento de su teléfono." },
  { id: "P-18", nombre: "Acta del Consejo de Administración", categoria: "corporativa", fecha: "2 jun 2026",
    fuente: "Fa-Yo-Kong de México, S.A. de C.V.", presenta: ALEJANDRA, sujetos: ["S-01", "S-07", "S-03"],
    descripcion: "Jonathan preside, otorga poder a Héctor, aprueba el proyecto y fija que todo pago mayor a $10,000 necesita su autorización." },
  { id: "P-19", nombre: "Denuncia de la inspectora", categoria: "actuaciones", fecha: "6 sep 2026", folio: "FED/COL/MZO/0002417/2026",
    fuente: "FGR · Unidad de Investigación y Litigación en Manzanillo", presenta: SILVANA, sujetos: ["S-05", "S-01"],
    descripcion: "Silvana rechazó el soborno, fue amenazada y su firma fue falsificada. Entrega voluntariamente su teléfono." },
];

/** Cada prueba tiene su PDF en /public/evidencias/<ID>.pdf (convertido del .docx original). */
export const EVIDENCIAS: Evidencia[] = BASE.map((e) => ({ estado: "revisado", archivo: `/evidencias/${e.id}.pdf`, ...e }));

/** Índice de pruebas en PDF. */
export const INDICE_PRUEBAS = "/evidencias/P-00.pdf";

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
  situacion?: string;
  pais?: "MX" | "CN" | "DE";
  porIdentificar?: boolean;
  foto?: string;
};

export const SUJETOS: Sujeto[] = [
  { id: "S-01", nombre: "Jonathan Ming", tipo: "persona", rol: "Acusado", pais: "CN", foto: "/img/jonathan-ming.webp", situacion: "Detenido el 20/09/2026 en Fráncfort",
    descripcion: "Ciudadano chino, nacido el 14 de marzo de 1971 en Shenzhen. Presidente y accionista mayoritario de Fa-Yo-Kong Group y presidente del Consejo de Fa-Yo-Kong de México. Nunca estuvo en México durante los hechos: dirigió todo por correo, WhatsApp, WeChat, videollamadas y banca electrónica (usuario JMING)." },
  { id: "S-02", nombre: "Fa-Yo-Kong Group Holdings", tipo: "empresa", rol: "Conglomerado · Shenzhen", pais: "CN",
    descripcion: "Conglomerado de comercio internacional valuado en ~2,000 millones de dólares, con operaciones en más de 30 países. Controlado por Jonathan Ming." },
  { id: "S-03", nombre: "Fa-Yo-Kong de México", tipo: "empresa", rol: "Filial mexicana · Manzanillo", pais: "MX",
    descripcion: "S.A. de C.V. constituida el 15/03/2021 (RFC FYK210315K47). Exporta legalmente limón, aguacate y mango a Asia, actividad que le sirvió de pantalla. El 99 % pertenece a Fa-Yo-Kong Group." },
  { id: "S-04", nombre: "Guangxi Fa-Yo-Kong Agricultural", tipo: "empresa", rol: "Filial china · destinataria", pais: "CN",
    descripcion: "Filial en Nanning, destinataria del contenedor. Rentó 20 ha, compró alambiques y solicitó la marca 蓝龙 / BLUE DRAGON para “tequila”." },
  { id: "S-05", nombre: "Ing. Silvana Madrigal Regalado", tipo: "persona", rol: "Testigo 1 · Inspectora fitosanitaria", pais: "MX", situacion: "Víctima y denunciante",
    descripcion: "Inspectora fitosanitaria oficial de la OISA Manzanillo. Rechazó dos sobornos y fue amenazada por Jonathan. Reportó a su jefe, denunció, y su nombre y firma fueron falsificados." },
  { id: "S-06", nombre: "C.P. Alejandra Guadalupe Ríos Villalobos", tipo: "persona", rol: "Testigo 2 · Contadora General", pais: "MX",
    descripcion: "Contadora General de Fa-Yo-Kong de México. Registró los pagos, oyó a Jonathan en videollamada y guardó la póliza que le ordenaron borrar." },
  { id: "S-07", nombre: "Lic. Héctor Ruvalcaba Ortiz", tipo: "persona", rol: "Gerente de Logística y apoderado", pais: "MX", situacion: "Detenido el 24/09/2026 · se reservó su derecho a declarar",
    descripcion: "Gerente de Logística y apoderado legal de Fa-Yo-Kong de México. Firmó la compra del agave y contrató al falsificador." },
  { id: "S-08", nombre: "Marco Antonio Salcido Ortega", tipo: "persona", rol: "Gestor · falsificador", pais: "MX", situacion: "Detenido el 26/09/2026 · se reservó su derecho a declarar",
    descripcion: "Gestor en el puerto de Manzanillo. Fabricó el certificado fitosanitario falso por $85,000." },
  { id: "S-09", nombre: "Chen Xiaoling", tipo: "persona", rol: "Tesorera de Fa-Yo-Kong Group", pais: "CN", situacion: "En China; no extraditable",
    descripcion: "Tesorera del grupo. Destinataria del correo en que Jonathan aprobó el Proyecto Azul; turnó el pago a Jonathan." },
  { id: "S-10", nombre: "Zhou Haitao", tipo: "persona", rol: "Director de Nuevos Negocios", pais: "CN", situacion: "En China",
    descripcion: "Elaboró el plan «Proyecto Azul» para producir “tequila” en Guangxi." },
  { id: "S-11", nombre: "Ing. Octavio Lara Cisneros", tipo: "persona", rol: "Jefe de la OISA Manzanillo", pais: "MX",
    descripcion: "Recibió el reporte de Silvana el 6 de agosto y certificó la bitácora de inspecciones (P-10)." },
  { id: "S-12", nombre: "José Refugio Navarro Hernández", tipo: "persona", rol: "Agricultor · vendedor de buena fe", pais: "MX",
    descripcion: "Propietario del predio «El Mezquital» en Arandas. Vendió los hijuelos y advirtió que la zona estaba bajo control por picudo." },
  { id: "S-13", nombre: "Aduana de Qinzhou", tipo: "autoridad", rol: "Retención y detección de plagas", pais: "CN",
    descripcion: "Descubrió que el cargamento era agave azul infestado de picudo y retuvo el contenedor el 3–4 de septiembre." },
  { id: "S-14", nombre: "Policía del Estado de Hesse", tipo: "autoridad", rol: "Detención en Fráncfort", pais: "DE",
    descripcion: "Detuvo a Jonathan el 20 de septiembre con fines de extradición y aseguró su teléfono." },
  { id: "S-15", nombre: "Cargamento de agave azul", tipo: "objeto", rol: "Contenedor PLTU 482917-3", pais: "MX",
    descripcion: "2,000 kg netos (2,270 kg brutos) de hijuelos de Agave tequilana Weber var. azul, ≈800 plantas en 180 huacales. Declarado falsamente como Agave americana ornamental de Comala, Colima." },
];

export type Relacion = { id: string; de: string; a: string; etiqueta: string; corroboracion: Corroboracion; evidencias: string[] };

export const RELACIONES: Relacion[] = [
  { id: "R-01", de: "S-01", a: "S-02", etiqueta: "Presidente y accionista mayoritario", corroboracion: "documentado", evidencias: ["P-14", "P-18"] },
  { id: "R-02", de: "S-02", a: "S-03", etiqueta: "Posee el 99 %", corroboracion: "documentado", evidencias: ["P-18"] },
  { id: "R-03", de: "S-02", a: "S-04", etiqueta: "Filial en China", corroboracion: "documentado", evidencias: ["P-15", "P-16"] },
  { id: "R-04", de: "S-01", a: "S-03", etiqueta: "Preside el Consejo · autoriza pagos", corroboracion: "documentado", evidencias: ["P-18", "P-12", "P-08"] },
  { id: "R-05", de: "S-10", a: "S-01", etiqueta: "Le entrega el Proyecto Azul", corroboracion: "documentado", evidencias: ["P-14"] },
  { id: "R-06", de: "S-01", a: "S-09", etiqueta: "Le comunica la aprobación", corroboracion: "documentado", evidencias: ["P-11"] },
  { id: "R-07", de: "S-01", a: "S-07", etiqueta: "«Do it the other way» · aprueba $85,000", corroboracion: "documentado", evidencias: ["P-11"] },
  { id: "R-08", de: "S-01", a: "S-05", etiqueta: "Ofrece dinero y amenaza", corroboracion: "documentado", evidencias: ["P-09", "P-11", "P-19"] },
  { id: "R-09", de: "S-07", a: "S-05", etiqueta: "Ofrece compensación (24 jul)", corroboracion: "declarado", evidencias: ["P-19"] },
  { id: "R-10", de: "S-07", a: "S-08", etiqueta: "Encarga el certificado falso", corroboracion: "documentado", evidencias: ["P-11"] },
  { id: "R-11", de: "S-03", a: "S-08", etiqueta: "Le paga $85,000", corroboracion: "documentado", evidencias: ["P-08", "P-13"] },
  { id: "R-12", de: "S-06", a: "S-03", etiqueta: "Contadora General", corroboracion: "documentado", evidencias: ["P-13"] },
  { id: "R-13", de: "S-07", a: "S-03", etiqueta: "Apoderado legal", corroboracion: "documentado", evidencias: ["P-18"] },
  { id: "R-14", de: "S-07", a: "S-12", etiqueta: "Firma la compra", corroboracion: "documentado", evidencias: ["P-01"] },
  { id: "R-15", de: "S-12", a: "S-15", etiqueta: "Vende el agave", corroboracion: "documentado", evidencias: ["P-01"] },
  { id: "R-16", de: "S-03", a: "S-15", etiqueta: "Transporta y exporta", corroboracion: "documentado", evidencias: ["P-02", "P-03"] },
  { id: "R-17", de: "S-08", a: "S-15", etiqueta: "Certificado falso", corroboracion: "documentado", evidencias: ["P-04"] },
  { id: "R-18", de: "S-05", a: "S-11", etiqueta: "Reporta el soborno (6 ago)", corroboracion: "documentado", evidencias: ["P-10"] },
  { id: "R-19", de: "S-13", a: "S-15", etiqueta: "Retiene · detecta plagas", corroboracion: "documentado", evidencias: ["P-05", "P-07"] },
  { id: "R-20", de: "S-15", a: "S-04", etiqueta: "Destinatario", corroboracion: "documentado", evidencias: ["P-05"] },
  { id: "R-21", de: "S-14", a: "S-01", etiqueta: "Detención (20 sep)", corroboracion: "documentado", evidencias: ["P-17B"] },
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
  puntos?: string[];
  /** Pruebas que reconoce en juicio. */
  pruebas?: string[];
  archivo?: string;
  acontecimientos: string[];
  sujeto?: string;
  pendiente?: boolean;
};

export const TESTIMONIOS: Testimonio[] = [
  { id: "T-01", testigo: "Ing. Silvana Madrigal Regalado", calidad: "Testigo 1 · Inspectora fitosanitaria, OISA Manzanillo", sujeto: "S-05",
    archivo: "/evidencias/P-19.pdf",
    resumen: "Jonathan le escribió, le ofreció dinero y la amenazó. Se negó, lo reportó, y después falsificaron su firma.",
    puntos: [
      "El 5 de agosto, Jonathan Ming le escribió desde +86 135 2876 4410 y le ofreció «una cantidad extra de dinero» para no revisar el origen del agave.",
      "Cuando se negó, le escribió: «Entonces tendrás problemas. Si no colaboras, esto se va a poner peor para ti».",
      "A la mañana siguiente lo bloqueó y reportó el soborno y la amenaza a su jefe.",
      "Nunca inspeccionó el contenedor PLTU 482917-3: el 9 de agosto revisó 8 contenedores y ninguno era de agave.",
      "Sobre el certificado P-04: «Tiene mi nombre, pero esa no es mi firma».",
      "No tiene ningún acuerdo con la Fiscalía: ella presentó la denuncia.",
    ],
    pruebas: ["P-04", "P-09", "P-10", "P-19"],
    acontecimientos: ["AC-06", "AC-10", "AC-12", "AC-15", "AC-19"] },
  { id: "T-02", testigo: "C.P. Alejandra Guadalupe Ríos Villalobos", calidad: "Testigo 2 · Contadora General, Fa-Yo-Kong de México", sujeto: "S-06",
    resumen: "Vio que Jonathan autorizaba cada peso, registró el pago al falsificador, lo oyó decir «Pay whatever is needed» y guardó la póliza que le ordenaron borrar.",
    puntos: [
      "Desde el 2 de junio, todo pago mayor a $10,000 necesitaba la autorización del señor Ming con su token.",
      "En la videollamada del 3 de agosto lo oyó decir: «The plants must pass the port. Pay whatever is needed».",
      "El pago del agave lo autorizó el usuario JMING el 5 de agosto.",
      "Registró la póliza E-0814: $85,000 a Marco Antonio Salcido, sin factura ni contrato, autorizada por excepción el 7 de agosto a las 2:13.",
      "El 5 de septiembre le ordenaron borrar la póliza; antes la imprimió con su bitácora de autorizaciones y la entregó a la policía el 24 de septiembre.",
      "No tiene ningún acuerdo con la Fiscalía.",
    ],
    pruebas: ["P-08", "P-12", "P-13", "P-18", "P-01", "P-14"],
    acontecimientos: ["AC-04", "AC-08", "AC-09", "AC-14", "AC-18", "AC-23"] },
];

export const TOTAL_TESTIMONIOS = TESTIMONIOS.length;

export function testimonioPorId(id: string) {
  return TESTIMONIOS.find((t) => t.id === id);
}

// ─────────────────────────── Matriz probatoria (cargos) ───────────────────────────

export type Proposicion = {
  id: string;
  cargo: string;
  fundamento: string;
  /** Cómo se prueba. */
  hecho: string;
  acontecimientos: string[];
  evidencias: string[];
  testimonios: string[];
};

export const PROPOSICIONES: Proposicion[] = [
  { id: "C-1", cargo: "Cohecho", fundamento: "Código Penal Federal, art. 222",
    hecho: "Jonathan ofreció «una cantidad extra de dinero» a una servidora pública para no revisar el agave. Se consuma al ofrecer, aunque ella no acepte.",
    acontecimientos: ["AC-06", "AC-10"], evidencias: ["P-09", "P-11", "P-19"], testimonios: ["T-01"] },
  { id: "C-2", cargo: "Amenazas", fundamento: "Código Penal Federal, art. 282",
    hecho: "«Si no colaboras, esto se va a poner peor para ti», escrito en cuanto ella se negó y confirmado en su propio teléfono.",
    acontecimientos: ["AC-10"], evidencias: ["P-09", "P-11", "P-19"], testimonios: ["T-01"] },
  { id: "C-3", cargo: "Falsificación y uso de documento falso", fundamento: "Código Penal Federal, arts. 243 y 244",
    hecho: "Certificado con el nombre y una firma falsa de Silvana, pagado con $85,000 autorizados por Jonathan.",
    acontecimientos: ["AC-11", "AC-14", "AC-15"], evidencias: ["P-04", "P-08", "P-10", "P-11", "P-13"], testimonios: ["T-01", "T-02"] },
  { id: "C-4", cargo: "Contrabando (exportación sin cumplir requisitos)", fundamento: "Código Fiscal de la Federación, art. 102",
    hecho: "El agave salió sin un certificado válido y con datos falsos de especie y origen.",
    acontecimientos: ["AC-13", "AC-15", "AC-16"], evidencias: ["P-02", "P-03", "P-04", "P-06"], testimonios: [] },
  { id: "C-5", cargo: "Delito contra la biodiversidad", fundamento: "Código Penal Federal, art. 417",
    hecho: "Tráfico de flora con una plaga que puede propagarse: picudo vivo, Fusarium y Pectobacterium.",
    acontecimientos: ["AC-17", "AC-20"], evidencias: ["P-07", "P-05", "P-01"], testimonios: [] },
  { id: "C-6", cargo: "Afectación a la Denominación de Origen Tequila", fundamento: "Ley Federal de Protección a la Propiedad Industrial",
    hecho: "Plan, marca y equipo para producir “tequila” fuera de México.",
    acontecimientos: ["AC-02", "AC-03", "AC-05"], evidencias: ["P-14", "P-15", "P-16"], testimonios: ["T-02"] },
  { id: "C-7", cargo: "Responsabilidad de Jonathan (autoría mediata)", fundamento: "Código Penal Federal, art. 13",
    hecho: "Cometió directamente el cohecho y las amenazas; la falsificación y el contrabando los ordenó y pagó por medio de otros.",
    acontecimientos: ["AC-03", "AC-04", "AC-11", "AC-14"], evidencias: ["P-11", "P-18", "P-12", "P-08", "P-13"], testimonios: ["T-02"] },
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

/** Respuestas de la Fiscalía a los argumentos previsibles de la defensa. */
export const OBJECIONES: { defensa: string; respuesta: string; pruebas: string[] }[] = [
  { defensa: "Jonathan nunca estuvo en México.", respuesta: "No necesitaba estar. Escribió él mismo a la inspectora, ordenó el plan B y autorizó cada pago con su token.", pruebas: ["P-09", "P-11", "P-08", "P-12", "P-13"] },
  { defensa: "Nunca ofreció una cantidad: dijo «no creo que sea necesario».", respuesta: "Ofreció «una cantidad extra de dinero» para no revisar el agave. Ofrecer ya es cohecho, aunque no diga cuánto ni ella acepte.", pruebas: ["P-09"] },
  { defensa: "La captura de pantalla se puede falsificar.", respuesta: "No es solo una captura: la conversación se extrajo con métodos forenses del teléfono de Silvana y aparece idéntica en el teléfono de Jonathan.", pruebas: ["P-09", "P-11"] },
  { defensa: "«Tendrás problemas» no es una amenaza.", respuesta: "Lo escribió justo cuando ella se negó, y después falsificaron su firma. Él mismo le dijo a Héctor: «Do it the other way».", pruebas: ["P-09", "P-04", "P-11"] },
  { defensa: "Héctor y el gestor actuaron por su cuenta.", respuesta: "Jonathan aprobó por escrito pagar el certificado falso y autorizó el pago en el banco y en la contabilidad.", pruebas: ["P-11", "P-08", "P-13"] },
  { defensa: "Exportar agave no es ilegal.", respuesta: "Es legal con permisos verdaderos. Ellos falsificaron el certificado: nadie falsifica algo legal.", pruebas: ["P-04", "P-03"] },
  { defensa: "Solo eran 2 toneladas; fue su primer intento.", respuesta: "Eran unas 800 plantas madre para llegar a 160,000 plantas. Lo atraparon en el primer intento, no era el único que planeaba.", pruebas: ["P-14"] },
  { defensa: "No pensaba huir.", respuesta: "Boleto solo de ida, comprado horas después de ordenar borrar todo.", pruebas: ["P-17A", "P-11"] },
];

/** Datos clave del caso. */
export const DATOS_CLAVE: [string, string][] = [
  ["Cantidad", "2,000 kg netos (2,270 kg brutos), ≈800 plantas, 180 huacales"],
  ["Compra", "$40,000 (SPEI de $20,000 el 05/08 + $20,000 en efectivo el 06/08)"],
  ["Mensajes a Silvana", "05/08/2026, 21:32–21:47, desde +86 135 2876 4410"],
  ["Pago del certificado falso", "$85,000 el 07/08 a Marco Antonio Salcido Ortega"],
  ["Contenedor / buque", "PLTU 482917-3 · MV Pacific Lotus, viaje 26W33"],
  ["Certificado falso", "E-26-0091733 (el folio real era de limón a Japón)"],
  ["Pedimento", "26 16 3456 6004521"],
  ["Origen real / declarado", "«El Mezquital», Arandas, Jalisco / «Vivero El Palmar», Comala, Colima (falso)"],
  ["Especie real / declarada", "Agave tequilana Weber var. azul / Agave americana L."],
  ["Reporte de Silvana", "06/08/2026, 08:31 h · queja interna QI-OISA-MZO-2026-014"],
  ["Denuncia", "06/09/2026"],
  ["Detención", "20/09/2026, 07:40 h, Fráncfort · vuelo de huida el 21/09"],
];
