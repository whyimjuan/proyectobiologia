# AGAVE CASE SYSTEM

Sistema de Gestión de Expedientes de la **Fiscalía General de la República** (institución y caso ficticios) para el expediente **ACS-2026-001 · Operación Agave**.

> **Material ficticio — Simulación académica.** Proyecto escolar de juicio simulado (equipo de la Fiscalía).

## Ejecutar en local

```bash
npm install
npm run dev        # http://localhost:3000
```

## Publicar en Cloudflare Pages

El sitio es una exportación estática (sin servidor ni base de datos).

- **Build command:** `npm run build`
- **Build output directory:** `out`

## Dónde están los datos

Todo el contenido del expediente está en `src/data/caso.ts` (acontecimientos, categorías y evidencias).
Las evidencias marcadas como `pendiente: true` son espacios reservados para registrar las evidencias reales del equipo.

## Fases

1. Layout, menú lateral, encabezado y dashboard ✅
2. Centro de evidencias y visor documental (PDF e imágenes)
3. Cronología y mapa
4. Sujetos, testimonios y red de relaciones
5. Matriz probatoria y modo audiencia
6. Revisión final

## Créditos de imágenes

- “Paisaje agavero (Tequila, Jalisco) I”, Wikimedia Commons, CC BY-SA 4.0.
- “CMA CGM Tosca by Night”, Wikimedia Commons, CC0.
- Mapa base: Esri World Imagery.
