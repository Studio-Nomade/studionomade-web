import { SOCIAL_LINKS } from "./social";

/**
 * Equipo principal del Studio: fuente única para /nosotros. Las páginas de área
 * no muestran equipo (revisión de Ana): el equipo vive solo en /nosotros.
 *
 * TODO-contenido: las tarjetas son una maqueta. Mientras no lleguen las fotos,
 * cada persona aparece como una silueta sobre un póster de color (referencia
 * editorial de Pinterest). Cuando lleguen, exportarlas recortadas (PNG/WebP con
 * transparencia, cuerpo entero) a `apps/web/public/team/<id>.webp` y completar
 * `photo`.
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo?: { src: string; width: number; height: number };
  /**
   * Perfiles personales. TODO-contenido: faltan los de cada persona; mientras,
   * `teamSocial` cae en los perfiles del Studio.
   */
  social?: { instagram?: string; linkedin?: string };
}

/** Equipo principal, en el orden indicado por dirección (2026-12-20). */
export const TEAM: TeamMember[] = [
  { id: "anna-sanhueza", name: "Anna Sanhueza", role: "Directora Creativa" },
  // TODO-contenido: confirmar la tilde de «Sebastián» con la persona.
  { id: "sebastian-robles", name: "Sebastián Robles", role: "Dirección Arquitectura" },
  { id: "catalina-torres", name: "Catalina Torres", role: "Planner & Art" },
  { id: "javiera-diaz", name: "Javiera Díaz", role: "Directora de Arte" },
  // TODO-contenido: confirmar el cargo de Carlos.
  { id: "carlos-bahamonde", name: "Carlos Bahamonde", role: "Cargo por confirmar" }
];

/** Perfiles de una persona; sin perfil propio, los del Studio (maqueta). */
export function teamSocial(member: TeamMember) {
  return {
    instagram: member.social?.instagram ?? SOCIAL_LINKS.instagram,
    linkedin: member.social?.linkedin ?? SOCIAL_LINKS.linkedin
  };
}

/** Iniciales para el retrato de reemplazo: primera letra de nombre y apellido. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? [words[0], words.at(-1)!] : words;
  return letters.map((word) => word.charAt(0).toLocaleUpperCase("es")).join("");
}
