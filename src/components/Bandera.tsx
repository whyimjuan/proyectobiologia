/** Banderas simplificadas (SVG) para indicar países relacionados. */
export function Bandera({ pais, className = "" }: { pais: "MX" | "CN" | "DE"; className?: string }) {
  const c = `inline-block h-[14px] w-[21px] overflow-hidden rounded-[2px] ${className}`;
  if (pais === "MX")
    return (
      <svg className={c} viewBox="0 0 3 2" aria-label="México" role="img">
        <rect width="1" height="2" fill="#2E6B4A" />
        <rect x="1" width="1" height="2" fill="#F2F2F2" />
        <rect x="2" width="1" height="2" fill="#B5473A" />
        <circle cx="1.5" cy="1" r=".22" fill="#8A6A3A" />
      </svg>
    );
  if (pais === "CN")
    return (
      <svg className={c} viewBox="0 0 30 20" aria-label="China" role="img">
        <rect width="30" height="20" fill="#C0453A" />
        <path d="M5 3l1 3h3l-2.5 2 1 3L5 9.2 2.5 11l1-3L1 6h3z" fill="#E8C35A" />
      </svg>
    );
  return (
    <svg className={c} viewBox="0 0 3 3" preserveAspectRatio="none" aria-label="Alemania" role="img">
      <rect width="3" height="1" fill="#222" />
      <rect y="1" width="3" height="1" fill="#B5473A" />
      <rect y="2" width="3" height="1" fill="#E2B84A" />
    </svg>
  );
}
