/** Símbolo geométrico inspirado en una planta de agave (identidad del sistema). */
export function Emblema({ size = 96, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-label="Emblema AGAVE CASE SYSTEM" role="img">
      <circle cx="50" cy="50" r="47" fill="none" stroke="#B69A65" strokeWidth="1.5" opacity=".75" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#B69A65" strokeWidth=".8" opacity=".45" />
      <g fill="#CDB27C">
        <path d="M50 14 L55 70 L45 70Z" />
        <path d="M34 24 L48 70 L41 71Z" opacity=".92" />
        <path d="M66 24 L52 70 L59 71Z" opacity=".92" />
        <path d="M21 38 L44 72 L37 74Z" opacity=".8" />
        <path d="M79 38 L56 72 L63 74Z" opacity=".8" />
        <path d="M15 56 L40 75 L33 77Z" opacity=".65" />
        <path d="M85 56 L60 75 L67 77Z" opacity=".65" />
      </g>
      <path d="M28 80 H72" stroke="#CDB27C" strokeWidth="2" />
      <path d="M36 85 H64" stroke="#CDB27C" strokeWidth="1.2" opacity=".7" />
    </svg>
  );
}
