/* eslint-disable @next/next/no-img-element */

type Alto = string | number;
const medida = (a: Alto) => (typeof a === "number" ? `${a}px` : a);

/** Escudo nacional: mitad izquierda del logotipo original (proporción 1269×562). */
export function EscudoFGR({ alto, className = "" }: { alto: Alto; className?: string }) {
  const h = medida(alto);
  return (
    <span className={`block shrink-0 overflow-hidden ${className}`} style={{ height: h, width: `calc(${h} * 1.0)` }}>
      <img src="/img/logo-fgr.png" alt="" aria-hidden style={{ height: h, aspectRatio: "1269 / 562" }} className="w-auto max-w-none" />
    </span>
  );
}

/**
 * Logotipo de la FGR: escudo nacional + bloque de texto compuesto con Montserrat
 * (letra ancha y ligera, líneas finas arriba y abajo), proporcional a `alto`.
 */
export function LogoFGR({ alto, className = "" }: { alto: Alto; className?: string }) {
  const h = medida(alto);
  const u = (f: number) => `calc(${h} * ${f})`;
  return (
    <span role="img" aria-label="Fiscalía General de la República" className={`inline-flex shrink-0 items-center ${className}`} style={{ height: h, gap: u(0.16) }}>
      <EscudoFGR alto={h} />
      <span className="flex flex-col justify-center text-center font-[family-name:var(--font-montserrat)] text-[#76787b]" style={{ height: u(0.84), width: u(1.42) }}>
        <span className="block bg-[#9a9c9f]" style={{ height: `max(1px, ${u(0.012)})` }} />
        <span className="block leading-none font-semibold" style={{ fontSize: u(0.44), marginTop: u(0.07), letterSpacing: "0.08em", paddingLeft: "0.08em" }}>FGR</span>
        <span className="block leading-[1.25] font-semibold whitespace-nowrap" style={{ fontSize: u(0.105), marginTop: u(0.07), letterSpacing: "0.14em", paddingLeft: "0.14em" }}>
          FISCALÍA GENERAL<br />DE LA REPÚBLICA
        </span>
        <span className="block bg-[#9a9c9f]" style={{ height: `max(1px, ${u(0.012)})`, marginTop: u(0.06) }} />
      </span>
    </span>
  );
}
