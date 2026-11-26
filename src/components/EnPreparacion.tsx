import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TODAS_LAS_SECCIONES } from "@/lib/navegacion";

/** Página de una sección que se construye en una fase posterior del proyecto. */
export function EnPreparacion({ href }: { href: string }) {
  const s = TODAS_LAS_SECCIONES.find((x) => x.href === href)!;
  const Icono = s.icono;
  return (
    <section className="seccion mx-auto mt-6 max-w-3xl px-2 py-10 text-center">
      <Icono size={44} strokeWidth={1.2} className="mx-auto text-oro" />
      <h1 className="font-serif mt-4 text-[40px] font-medium">{s.titulo}</h1>
      <p className="mx-auto mt-2 max-w-xl text-[15px] text-suave">
        Esta sección se construye en la <span className="text-oro2">Fase {s.fase}</span> del sistema. Todo el contenido se
        cargará desde los datos locales del expediente ACS-2026-001.
      </p>
      <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-md border border-oro px-4 py-2 text-[14px] text-oro2 hover:bg-[rgb(182_154_101/0.12)]">
        <ArrowLeft size={16} /> Volver al Dashboard
      </Link>
    </section>
  );
}
