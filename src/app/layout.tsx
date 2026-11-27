import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans, IBM_Plex_Mono, Cinzel, Cormorant_Garamond } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { Acceso } from "@/components/Acceso";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const plexSans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });
const cinzel = Cinzel({ variable: "--font-cinzel-f", subsets: ["latin"], weight: ["500", "600"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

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
      className={`${inter.variable} ${plexSans.variable} ${plexMono.variable} ${cinzel.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="h-full">
        <Acceso>
          <AppShell>{children}</AppShell>
        </Acceso>
      </body>
    </html>
  );
}
