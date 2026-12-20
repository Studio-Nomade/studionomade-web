/**
 * Silueta de maqueta para las tarjetas del equipo, mientras llegan las fotos
 * recortadas (TODO-contenido). Tres poses en la línea de la referencia
 * editorial: sentada en silla, de pie y sentada en piso alto. La persona usa
 * `currentColor`; el mueble, `--figure-prop` (definido en el módulo del póster).
 */
export type TeamPose = "chair" | "standing" | "stool";

/** Extremidades: trazos redondeados del color de la persona. */
function Limb({ d, w }: { d: string; w: number }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Cabeza con pelo, cuello y torso con hombros redondeados, centrados en x=100. */
function Upper({ y }: { y: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path
        d="M100 0c9 0 15 6 15 15 0 10-6 17-15 17s-15-7-15-17C85 6 91 0 100 0Z"
        fill="currentColor"
      />
      <path
        d="M85 13c0-9 6-15 15-15 10 0 16 7 16 15l-3-2c-3-5-7-7-13-7-7 0-11 3-15 9Z"
        fill="currentColor"
      />
      <path d="M95 30h10v10H95z" fill="currentColor" />
      <path
        d="M100 38c-10 0-19 2-24 6-4 3-5 8-5 14l3 24c1 10 4 22 5 34h42c1-12 4-24 5-34l3-24c0-6-1-11-5-14-5-4-14-6-24-6Z"
        fill="currentColor"
      />
    </g>
  );
}

function Shoe({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <path
      d={flip ? `M${x - 4} 0h10c6 0 10 3 10 7H${x - 4}Z` : `M${x + 4} 0h-10c-6 0-10 3-10 7h20Z`}
      fill="currentColor"
    />
  );
}

function ChairPose() {
  return (
    <>
      <g fill="none" stroke="var(--figure-prop)" strokeWidth="4" strokeLinecap="round">
        <path d="M80 120v56M120 120v56" />
        <path d="M70 178h60" strokeWidth="8" />
        <path d="M74 182l-8 100M126 182l8 100" />
      </g>
      <Limb d="M92 170c-10 4-18 10-20 18l-3 72" w={17} />
      <Limb d="M108 170c10 4 18 10 20 18l4 72" w={17} />
      <g transform="translate(0 262)">
        <Shoe x={68} />
        <Shoe x={134} flip />
      </g>
      <Upper y={52} />
      <Limb d="M78 102l-8 36 14 36" w={11} />
      <Limb d="M122 102l8 36-14 36" w={11} />
    </>
  );
}

function StandingPose() {
  return (
    <>
      <Limb d="M93 150l-3 60-1 64" w={16} />
      <Limb d="M107 150l3 60 1 64" w={16} />
      <g transform="translate(0 272)">
        <Shoe x={89} />
        <Shoe x={111} flip />
      </g>
      <Upper y={36} />
      <Limb d="M77 86l-7 40 14 24" w={11} />
      <Limb d="M123 86l7 40-14 24" w={11} />
    </>
  );
}

function StoolPose() {
  return (
    <>
      <g fill="none" stroke="var(--figure-prop)" strokeWidth="4" strokeLinecap="round">
        <path d="M76 204h48" strokeWidth="9" />
        <path d="M82 208l-10 76M118 208l10 76M78 252h44" />
      </g>
      <Limb d="M92 196c-10 2-18 8-22 16l-4 60" w={17} />
      <Limb d="M108 196c10 2 18 8 22 16l4 60" w={17} />
      <g transform="translate(0 272)">
        <Shoe x={66} />
        <Shoe x={134} flip />
      </g>
      <Upper y={80} />
      <Limb d="M78 130l-10 38 26 30" w={11} />
      <Limb d="M122 130l10 38-26 30" w={11} />
    </>
  );
}

export function TeamFigure({ pose, className }: { pose: TeamPose; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 300"
      aria-hidden="true"
      focusable="false"
      className={className}
      data-pose={pose}
    >
      <ellipse cx="100" cy="284" rx="58" ry="5" fill="currentColor" opacity="0.16" />
      {pose === "chair" ? <ChairPose /> : pose === "standing" ? <StandingPose /> : <StoolPose />}
    </svg>
  );
}
