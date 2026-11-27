"use client";

import { useEffect, useState } from "react";
import { Scale } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [contraido, setContraido] = useState(false);

  // Recordar si el menú está contraído
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setContraido(localStorage.getItem("agave:menu") === "1");
  }, []);
  const alternar = () =>
    setContraido((v) => {
      localStorage.setItem("agave:menu", v ? "0" : "1");
      return !v;
    });

  return (
    <div className="flex h-full">
      <Sidebar contraido={contraido} alternar={alternar} />
      <div className="flex h-screen min-w-0 flex-1 flex-col overflow-y-auto">
        <Header />
        <main className="flex-1 px-6 pt-5 pb-4">{children}</main>
        <footer className="mt-2 flex items-center gap-4 border-t border-linea bg-[rgb(255_255_255/0.6)] px-6 py-3 text-[13px] text-texto">
          <Scale size={22} className="text-oro" />
          <span className="tracking-[0.04em]">Fiscalía General de la República</span>
          <span className="h-4 w-px bg-linea2" />
          <span>Sistema de Gestión de Expedientes</span>
          <span className="ml-auto text-[12px] tracking-[0.1em] text-oro2">JUSTICIA • INVESTIGACIÓN • VERDAD</span>
        </footer>
      </div>
    </div>
  );
}
