"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { MENU, seccionActual } from "@/lib/navegacion";
import { EscudoFGR, LogoFGR } from "./LogoFGR";

export function Sidebar({ contraido, alternar }: { contraido: boolean; alternar: () => void }) {
  const pathname = usePathname();
  const activa = seccionActual(pathname);

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-linea bg-gradient-to-b from-white to-white transition-[width] duration-300 ${
        contraido ? "w-[78px]" : "w-[250px]"
      }`}
    >
      <Link href="/" className="flex flex-col items-center gap-2 px-3 pt-5 pb-3" title="Ir al Dashboard">
        {contraido ? <EscudoFGR alto={46} /> : <LogoFGR alto={78} />}
        {!contraido && (
          <div className="w-full border-t border-linea pt-2 text-center text-[11px] leading-snug tracking-[0.08em] text-suave uppercase">
            Sistema de Gestión de Expedientes
          </div>
        )}
      </Link>

      <nav className="sin-barra flex-1 overflow-y-auto px-3 pb-2">
        {MENU.map((g) => (
          <div key={g.grupo}>
            {!contraido && (
              <div className="px-3 pt-3 pb-1 text-[10.5px] font-semibold tracking-[0.18em] text-suave uppercase">{g.grupo}</div>
            )}
            {contraido && <div className="mx-3 my-2 border-t border-linea2" />}
            {g.items.map((item) => {
              const Icono = item.icono;
              const on = item.href === activa.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.titulo}
                  className={`my-[2px] flex items-center gap-3 rounded-md border px-3 py-[7px] text-[14px] transition-colors ${
                    on
                      ? "border-transparent border-l-oro bg-[rgb(17_17_17/0.12)] text-oro2 [border-left-width:3px]"
                      : "border-transparent text-texto hover:bg-white/5 hover:text-texto"
                  } ${contraido ? "justify-center px-0" : ""}`}
                >
                  <Icono size={19} strokeWidth={1.7} className={on ? "text-oro2" : "text-suave"} />
                  {!contraido && <span>{item.titulo}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <button
        onClick={alternar}
        className="mx-3 mb-3 flex items-center justify-center gap-2 rounded-md border border-linea2 px-3 py-2 text-[12.5px] text-suave hover:border-oro hover:text-texto"
        aria-label={contraido ? "Expandir menú" : "Contraer menú"}
      >
        {contraido ? <ChevronsRight size={16} /> : <><ChevronsLeft size={16} /> Contraer menú</>}
      </button>
    </aside>
  );
}
