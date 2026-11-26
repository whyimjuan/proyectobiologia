import type { Corroboracion } from "@/data/caso";

/** Etiquetas de estado de corroboración (compartidas entre componentes de servidor y cliente). */
export const ETIQUETA_CORROBORACION: Record<Corroboracion, { texto: string; clase: string }> = {
  documentado: { texto: "DOCUMENTADO", clase: "border-[rgb(111_176_140/0.5)] bg-[rgb(111_176_140/0.14)] text-[#9fd4b6]" },
  declarado: { texto: "DECLARADO", clase: "border-[rgb(150_175_200/0.5)] bg-[rgb(150_175_200/0.14)] text-[#c9d6e3]" },
  pendiente: { texto: "PENDIENTE DE CORROBORACIÓN", clase: "border-dashed border-oro bg-[rgb(182_154_101/0.12)] text-oro2" },
};
