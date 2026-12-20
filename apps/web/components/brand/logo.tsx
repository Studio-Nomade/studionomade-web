import { LOGO_CREATIVE_MOVEMENT, LOGO_MARK, LOGO_STUDIO_NOMADE, LOGO_VIEWBOX } from "./logo-paths";

export type LogoVariant = "mark" | "wordmark" | "lockup" | "full" | "inline";

const PATHS: Record<Exclude<LogoVariant, "inline">, string[]> = {
  mark: LOGO_MARK,
  wordmark: LOGO_STUDIO_NOMADE,
  lockup: [...LOGO_MARK, ...LOGO_STUDIO_NOMADE],
  full: [...LOGO_MARK, ...LOGO_STUDIO_NOMADE, ...LOGO_CREATIVE_MOVEMENT]
};

/**
 * Logotipo oficial de Studio Nomade (revisión de Ana, A0.4): donde el sitio
 * firma como Studio Nomade usa el logo, no texto suelto.
 *
 * - `mark`: isologo solo.
 * - `wordmark`: «STUDIO NOMADE».
 * - `lockup`: isologo + «STUDIO NOMADE» (cabecera).
 * - `full`: isologo + «STUDIO NOMADE» + «CREATIVE MOVEMENT».
 * - `inline`: isologo a la mitad junto a «STUDIO NOMADE», para tamaños chicos
 *   (cabecera): en el `lockup` oficial el nombre mide un quinto del isologo y a
 *   40 px de alto quedaría ilegible.
 *
 * Toma el color del texto (`currentColor`). Con `title` es una imagen con nombre
 * accesible; sin él, decorativo.
 */
export function Logo({
  variant = "lockup",
  title,
  className
}: {
  variant?: LogoVariant;
  title?: string;
  className?: string;
}) {
  const a11y = {
    role: title ? "img" : undefined,
    "aria-label": title,
    "aria-hidden": title ? undefined : true
  } as const;

  if (variant === "inline") {
    // Isologo (origen 271,69; alto 484) a escala 0,5 → 242 de alto. El nombre
    // (origen 843,204; alto 103) va a 268 unidades, centrado en vertical.
    return (
      <svg
        className={className}
        viewBox="0 0 1677 242"
        fill="currentColor"
        focusable="false"
        data-logo={variant}
        {...a11y}
      >
        <g transform="scale(0.5) translate(-271 -69)">
          {LOGO_MARK.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
        <g transform="translate(-575 -134.5)">
          {LOGO_STUDIO_NOMADE.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox={LOGO_VIEWBOX[variant]}
      fill="currentColor"
      focusable="false"
      data-logo={variant}
      {...a11y}
    >
      {PATHS[variant].map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
}
