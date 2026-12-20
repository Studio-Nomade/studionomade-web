import { Logo } from "./logo";
import styles from "./chameleon-mark.module.css";

/**
 * Isologo de Studio Nomade que pasa por los colores de las cuatro áreas
 * (revisión de Ana, A2.1 / A8.1 y espacio de la animación de la home, A1.4).
 * Es solo CSS; con movimiento reducido queda fijo en el color de Branding.
 */
export function ChameleonMark({
  className,
  size = "md"
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span
      className={[styles.mark, className].filter(Boolean).join(" ")}
      data-size={size}
      aria-hidden="true"
    >
      <Logo variant="mark" />
    </span>
  );
}
