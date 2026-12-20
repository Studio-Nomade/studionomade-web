import { AREA_BY_SLUG, type StudioAreaSlug } from "../../content/area-meta";
import styles from "./area-chip.module.css";

/**
 * Etiqueta de área con relleno del color del área (revisión de Ana, A3.3): el
 * mismo color por área en todo el sitio y el nombre completo, no la sigla.
 */
export function AreaChip({
  area,
  className,
  size = "md"
}: {
  area: StudioAreaSlug;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={[styles.chip, className].filter(Boolean).join(" ")}
      data-accent={area}
      data-size={size}
    >
      {AREA_BY_SLUG[area].name}
    </span>
  );
}

/** Varias etiquetas de área (un proyecto puede tener más de una). */
export function AreaChips({
  areas,
  className,
  size
}: {
  areas: StudioAreaSlug[];
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <ul className={[styles.list, className].filter(Boolean).join(" ")} aria-label="Áreas">
      {areas.map((area) => (
        <li key={area}>
          <AreaChip area={area} size={size} />
        </li>
      ))}
    </ul>
  );
}
