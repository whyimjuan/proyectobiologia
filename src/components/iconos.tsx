import {
  Building2, FileText, MessageSquare, Banknote, Leaf, Truck, Ship, Search, Plane, User, Folder, Mail, Scale, Mic,
  ShieldAlert, Globe2, type LucideIcon,
} from "lucide-react";
import type { CategoriaId, IconoAcontecimiento } from "@/data/caso";

export const ICONO_ACONTECIMIENTO: Record<IconoAcontecimiento, LucideIcon> = {
  empresa: Building2, documento: FileText, mensaje: MessageSquare, dinero: Banknote, agave: Leaf,
  camion: Truck, barco: Ship, inspeccion: Search, avion: Plane, detencion: User,
};

export const ICONO_CATEGORIA: Record<CategoriaId, LucideIcon> = {
  corporativa: Building2, comercial: Banknote, transporte: Truck, fitosanitaria: ShieldAlert,
  comunicaciones: Mail, periciales: Scale, china: Globe2, actuaciones: Folder, testimonios: Mic,
};
