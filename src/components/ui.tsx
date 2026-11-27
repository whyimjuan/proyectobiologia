import type { EstadoEvidencia, Solidez } from "@/data/caso";

/** Encabezado estándar de cada sección. */
export function EncabezadoPagina({
  etiqueta, titulo, subtitulo, children,
}: { etiqueta: string; titulo: string; subtitulo?: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end gap-4">
      <div className="min-w-0">
        <span className="font-mono text-[13px] tracking-[0.08em] text-oro2">{etiqueta}</span>
        <h1 className="font-serif mt-1 text-[44px] leading-tight font-medium">{titulo}</h1>
        {subtitulo && <p className="font-serif text-[20px] text-[#dfe6ec] italic">{subtitulo}</p>}
      </div>
      {children && <div className="ml-auto flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

export const ESTADO_EVIDENCIA: Record<EstadoEvidencia, { texto: string; clase: string }> = {
  revisado: { texto: "REVISADO", clase: "border-[rgb(111_176_140/0.5)] bg-[rgb(111_176_140/0.14)] text-[#9fd4b6]" },
  "en-revision": { texto: "EN REVISIÓN", clase: "border-[rgb(220_196_143/0.5)] bg-[rgb(182_154_101/0.14)] text-oro2" },
  "sin-archivos": { texto: "SIN ARCHIVOS", clase: "border-linea2 bg-white/[0.04] text-suave" },
};

export const SOLIDEZ: Record<Solidez, { texto: string; clase: string; barra: string }> = {
  solida: { texto: "ACREDITADA", clase: "border-[rgb(111_176_140/0.5)] bg-[rgb(111_176_140/0.14)] text-[#9fd4b6]", barra: "bg-ok" },
  parcial: { texto: "PARCIAL", clase: "border-[rgb(220_196_143/0.5)] bg-[rgb(182_154_101/0.14)] text-oro2", barra: "bg-oro" },
  "por-vincular": { texto: "POR VINCULAR", clase: "border-dashed border-linea bg-white/[0.03] text-suave", barra: "bg-acero" },
};

export function Etiqueta({ clase, children }: { clase: string; children: React.ReactNode }) {
  return (
    <span className={`inline-block rounded border px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] whitespace-nowrap ${clase}`}>
      {children}
    </span>
  );
}

/** Botón tipo "chip" para filtros. */
export function Chip({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={activo}
      className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
        activo ? "border-oro bg-[rgb(182_154_101/0.18)] text-oro2" : "border-linea2 text-suave hover:border-linea hover:text-texto"
      }`}
    >
      {children}
    </button>
  );
}

export const BOTON =
  "inline-flex items-center gap-2 rounded-md border border-oro px-3.5 py-1.5 text-[13.5px] text-oro2 hover:bg-[rgb(182_154_101/0.14)] disabled:cursor-not-allowed disabled:opacity-40";
export const BOTON_ICONO =
  "grid h-9 w-9 place-items-center rounded-md border border-linea2 text-suave hover:border-oro hover:text-oro2 disabled:cursor-not-allowed disabled:opacity-35";
