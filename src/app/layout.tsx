import type { Metadata } from "next";
import { IBM_Plex_Mono, Montserrat } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { Acceso } from "@/components/Acceso";

const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "AGAVE CASE SYSTEM · Fiscalía General de la República",
  description:
    "Sistema de Gestión de Expedientes · Operación Agave (ACS-2026-001). Sitio de un juicio simulado escolar; no es verídico.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plexMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="h-full">
        <Acceso>
          <AppShell>{children}</AppShell>
        </Acceso>
      </body>
    </html>
  );
}
