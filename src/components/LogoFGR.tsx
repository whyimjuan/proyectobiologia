/* eslint-disable @next/next/no-img-element */

/** Logotipo de la FGR con su proporción original (1269×562): nunca se deforma dentro de un flex. */
export function LogoFGR({ alto, className = "" }: { alto: string | number; className?: string }) {
  return (
    <img
      src="/img/logo-fgr.png"
      alt="Fiscalía General de la República"
      style={{ height: alto, aspectRatio: "1269 / 562" }}
      className={`w-auto max-w-none shrink-0 object-contain ${className}`}
    />
  );
}

/** Solo el escudo (mitad izquierda del logotipo), para espacios cuadrados. */
export function EscudoFGR({ alto, className = "" }: { alto: number; className?: string }) {
  return (
    <span className={`block shrink-0 overflow-hidden ${className}`} style={{ height: alto, width: alto * 1.02 }}>
      <img src="/img/logo-fgr.png" alt="Fiscalía General de la República" style={{ height: alto, aspectRatio: "1269 / 562" }} className="w-auto max-w-none" />
    </span>
  );
}
