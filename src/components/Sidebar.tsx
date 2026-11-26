"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { MENU, seccionActual } from "@/lib/navegacion";
import { Emblema } from "./Emblema";

export function Sidebar({ contraido, alternar }: { contraido: boolean; alternar: () => void }) {
  const pathname = usePathname();
  const activa = seccionActual(pathname);

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-linea bg-gradient-to-b from-[#132a46] to-[#0e2038] transition-[width] duration-300 ${
        contraido ? "w-[78px]" : "w-[250px]"
      }`}
    >
      <Link href="/" className="flex flex-col items-center gap-2 px-3 pt-5 pb-3" title="Ir al Dashboard">
        <Emblema size={contraido ? 48 : 88} />
        {!contraido && (
          <div className="text-center">
            <div className="font-cinzel text-[28px] leading-none tracking-[0.06em] text-[#efe8d8]">AGAVE</div>
            <div className="font-cinzel mt-1 text-[11px] tracking-[0.32em] text-suave">CASE SYSTEM</div>
          </div>
        )}
      </Link>

      <nav className="sin-barra flex-1 overflow-y-auto px-3 pb-2">
        {MENU.map((g) => (
          <div key={g.grupo}>
            {!contraido && (
              <div className="px-3 pt-3 pb-1 text-[10.5px] font-semibold tracking-[0.18em] text-[#8095ab] uppercase">{g.grupo}</div>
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
                      ? "border-transparent border-l-oro bg-[rgb(182_154_101/0.12)] text-oro2 [border-left-width:3px]"
                      : "border-transparent text-[#cfd8e1] hover:bg-white/5 hover:text-white"
                  } ${contraido ? "justify-center px-0" : ""}`}
                >
                  <Icono size={19} strokeWidth={1.7} className={on ? "text-oro2" : "text-[#b4c0cc]"} />
                  {!contraido && <span>{item.titulo}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <button
        onClick={alternar}
        className="mx-3 mb-3 flex items-center justify-center gap-2 rounded-md border border-linea2 px-3 py-2 text-[12.5px] text-suave hover:border-oro hover:text-white"
        aria-label={contraido ? "Expandir menú" : "Contraer menú"}
      >
        {contraido ? <ChevronsRight size={16} /> : <><ChevronsLeft size={16} /> Contraer menú</>}
      </button>
    </aside>
  );
}
