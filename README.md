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

Todo el contenido del expediente está en `src/data/caso.ts`: acontecimientos, categorías, evidencias, sujetos,
relaciones, testimonios y matriz probatoria. Los elementos con `pendiente: true` son espacios reservados.

### Registrar una evidencia

1. Copia el archivo (PDF o imagen) a `public/evidencias/`, por ejemplo `public/evidencias/EV-001.pdf`.
2. En `src/data/caso.ts`, en la entrada `EV-001`, cambia `nombre`, `descripcion`, `fuente`, agrega
   `archivo: "/evidencias/EV-001.pdf"` y quita `pendiente: true`.
3. Opcional: `sujetos: ["S-01"]` y `custodia: [{ etapa: "obtencion", fecha: "…", responsable: "…" }]`.

Los testimonios funcionan igual, con archivos en `public/testimonios/`.

## Secciones

1. Dashboard e información del caso
2. Centro de evidencias con visor (PDF.js e imágenes: páginas, zoom, giro, pantalla completa), documentación y cadena de custodia
3. Cronología y mapa geográfico con recorrido animado
4. Sujetos y entidades, testimonios y red de relaciones (React Flow)
5. Matriz probatoria, teoría del caso y modo presentación (← → avanzar, F pantalla completa, G índice, Esc salir)

## Créditos de imágenes

- “Paisaje agavero (Tequila, Jalisco) I”, Wikimedia Commons, CC BY-SA 4.0.
- “CMA CGM Tosca by Night”, Wikimedia Commons, CC0.
- Mapa base: Esri World Imagery.
