/** Minúsculas y sin acentos, para búsquedas. */
export function normalizar(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
