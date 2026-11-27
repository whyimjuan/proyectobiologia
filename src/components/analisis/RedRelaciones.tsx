"use client";

import "@xyflow/react/dist/style.css";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ReactFlow, Background, Controls, MarkerType, Handle, Position, type Edge, type Node, type NodeProps,
} from "@xyflow/react";
import { X } from "lucide-react";
import { RELACIONES, SUJETOS, sujetoPorId, type Corroboracion, type Sujeto } from "@/data/caso";
import { ETIQUETA_CORROBORACION } from "@/lib/corroboracion";
import { useHash } from "@/lib/useHash";
import { Chip, EncabezadoPagina, Etiqueta } from "@/components/ui";
import { ICONO_SUJETO } from "./Sujetos";

/** Posiciones fijas de la red (legibles en proyector). */
const POS: Record<string, { x: number; y: number }> = {
  // Fila superior: dirección del grupo · centro: operación en México · derecha: víctima y autoridades
  "S-10": { x: -620, y: 0 },
  "S-09": { x: -620, y: 170 },
  "S-01": { x: 0, y: 0 },
  "S-14": { x: 620, y: 0 },
  "S-02": { x: -310, y: 170 },
  "S-03": { x: 0, y: 260 },
  "S-06": { x: -310, y: 400 },
  "S-07": { x: 0, y: 480 },
  "S-05": { x: 380, y: 230 },
  "S-11": { x: 700, y: 400 },
  "S-12": { x: -310, y: 640 },
  "S-08": { x: 380, y: 640 },
  "S-04": { x: -620, y: 860 },
  "S-15": { x: 0, y: 860 },
  "S-13": { x: 380, y: 860 },
};

const COLOR: Record<Corroboracion, string> = { documentado: "#6fb08c", declarado: "#a9bfd4", pendiente: "#dcc48f" };

type DatosNodo = { sujeto: Sujeto; atenuado: boolean; elegido: boolean };

function NodoSujeto({ data }: NodeProps<Node<DatosNodo>>) {
  const s = data.sujeto;
  const I = ICONO_SUJETO[s.tipo];
  return (
    <div
      className={`flex w-[230px] items-center gap-3 rounded-xl border px-3.5 py-3 transition-opacity ${
        data.elegido ? "border-oro2 bg-[#24456f] shadow-[0_0_0_4px_rgb(220_196_143/0.2)]" : s.id === "S-01" ? "border-oro bg-[#1e3d63]" : "border-[rgb(220_196_143/0.35)] bg-[#17324f]"
      } ${data.atenuado ? "opacity-30" : ""}`}
    >
      <Handle type="target" position={Position.Top} className="!h-1.5 !w-1.5 !border-0 !bg-oro" />
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-linea"><I size={19} className="text-oro2" /></span>
      <div className="min-w-0">
        <div className="text-[14px] leading-tight font-medium text-texto">{s.nombre}</div>
        <div className="text-[12px] text-oro2">{s.rol}</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!h-1.5 !w-1.5 !border-0 !bg-oro" />
    </div>
  );
}
const TIPOS = { sujeto: NodoSujeto };

export function RedRelaciones() {
  const [hash, setHash] = useHash();
  const [filtro, setFiltro] = useState<Corroboracion | "todas">("todas");
  const elegido = sujetoPorId(hash);

  const vecinos = useMemo(() => {
    if (!elegido) return null;
    const v = new Set([elegido.id]);
    RELACIONES.forEach((r) => { if (r.de === elegido.id) v.add(r.a); if (r.a === elegido.id) v.add(r.de); });
    return v;
  }, [elegido]);

  const nodos: Node<DatosNodo>[] = SUJETOS.map((s) => ({
    id: s.id, type: "sujeto", position: POS[s.id] ?? { x: 0, y: 0 },
    data: { sujeto: s, atenuado: !!vecinos && !vecinos.has(s.id), elegido: elegido?.id === s.id },
  }));

  const aristas: Edge[] = RELACIONES.filter((r) => filtro === "todas" || r.corroboracion === filtro).map((r) => {
    const tocado = !elegido || r.de === elegido.id || r.a === elegido.id;
    return {
      id: r.id, source: r.de, target: r.a, label: r.etiqueta,
      animated: r.corroboracion === "pendiente",
      style: { stroke: COLOR[r.corroboracion], strokeWidth: tocado ? 2.2 : 1, opacity: tocado ? 1 : 0.2, strokeDasharray: r.corroboracion === "declarado" ? "6 5" : undefined },
      markerEnd: { type: MarkerType.ArrowClosed, color: COLOR[r.corroboracion] },
      labelStyle: { fill: "#eef2f6", fontSize: 12, fontFamily: "var(--font-inter)" },
      labelBgStyle: { fill: "#0f223a", fillOpacity: tocado ? 0.92 : 0.3 },
      labelBgPadding: [6, 3] as [number, number],
      labelBgBorderRadius: 4,
    };
  });

  const relElegido = elegido ? RELACIONES.filter((r) => r.de === elegido.id || r.a === elegido.id) : [];

  return (
    <div className="grid gap-5 pb-4">
      <EncabezadoPagina etiqueta="EXPEDIENTE · VÍNCULOS" titulo="Red de relaciones" subtitulo="Cómo se conectan el acusado, su empresa y cada eslabón del envío.">
        <Chip activo={filtro === "todas"} onClick={() => setFiltro("todas")}>Todas</Chip>
        {(Object.keys(COLOR) as Corroboracion[]).filter((c) => RELACIONES.some((r) => r.corroboracion === c)).map((c) => (
          <Chip key={c} activo={filtro === c} onClick={() => setFiltro(c)}>
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: COLOR[c] }} />
            {c === "documentado" ? "Documentadas" : c === "declarado" ? "Declaradas" : "Pendientes"}
          </Chip>
        ))}
      </EncabezadoPagina>

      <div className="panel relative h-[min(72vh,760px)] min-h-[480px] bg-[#0e1f34]">
        <ReactFlow
          nodes={nodos}
          edges={aristas}
          nodeTypes={TIPOS}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          nodesConnectable={false}
          onNodeClick={(_, n) => setHash(elegido?.id === n.id ? "" : n.id)}
          onPaneClick={() => setHash("")}
          proOptions={{ hideAttribution: true }}
          minZoom={0.3}
        >
          <Background color="rgb(220 196 143 / 0.12)" gap={28} />
          <Controls position="bottom-right" showInteractive={false} />
        </ReactFlow>

        <div className="absolute bottom-4 left-4 z-10 grid gap-1 rounded-md border border-linea bg-[rgb(10_22_37/0.9)] px-3.5 py-2.5 text-[12.5px]">
          <span className="flex items-center gap-2"><span className="w-6 border-t-2" style={{ borderColor: COLOR.documentado }} /> Documentada</span>
          <span className="flex items-center gap-2"><span className="w-6 border-t-2 border-dashed" style={{ borderColor: COLOR.declarado }} /> Declarada</span>
          <span className="flex items-center gap-2"><span className="w-6 border-t-2 border-dotted" style={{ borderColor: COLOR.pendiente }} /> Pendiente de corroborar</span>
          <span className="mt-1 text-suave">Haz clic en un nodo para aislar sus vínculos.</span>
        </div>

        {elegido && (
          <div className="aparecer absolute top-4 right-4 z-10 w-[330px] rounded-xl border border-linea bg-[#16304f] p-5 shadow-2xl">
            <button onClick={() => setHash("")} className="absolute top-4 right-4 text-suave hover:text-white" aria-label="Cerrar"><X size={18} /></button>
            <div className="font-mono text-[12px] text-oro2">{elegido.id} · {elegido.rol.toUpperCase()}</div>
            <div className="font-plex mt-1 pr-6 text-[18px] font-medium">{elegido.nombre}</div>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#dce3ea]">{elegido.descripcion}</p>
            <div className="mt-3 grid gap-1.5">
              {relElegido.map((r) => {
                const c = ETIQUETA_CORROBORACION[r.corroboracion];
                return (
                  <div key={r.id} className="rounded-md border border-linea2 px-3 py-2 text-[13px]">
                    <div className="flex items-center gap-2"><span>{r.etiqueta}</span><span className="ml-auto"><Etiqueta clase={c.clase}>{c.texto}</Etiqueta></span></div>
                    {r.evidencias.length > 0 && (
                      <div className="mt-1 flex gap-2">{r.evidencias.map((e) => <Link key={e} href={`/evidencias/#${e}`} className="font-mono text-[12px] text-oro2 underline underline-offset-2">{e}</Link>)}</div>
                    )}
                  </div>
                );
              })}
            </div>
            <Link href={`/sujetos/#${elegido.id}`} className="mt-3 inline-block text-[13px] text-oro2 underline underline-offset-4">Ficha completa →</Link>
          </div>
        )}
      </div>
    </div>
  );
}
