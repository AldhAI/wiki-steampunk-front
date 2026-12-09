// Engranaje decorativo en SVG. Hereda el color con currentColor.
export function Engranaje({ tamano = 120, dientes = 12, className = "" }) {
  const centro = tamano / 2;
  const radio = tamano * 0.34;
  const altoDiente = tamano * 0.12;
  const anchoDiente = tamano * 0.11;

  return (
    <svg
      className={`engranaje ${className}`.trim()}
      width={tamano}
      height={tamano}
      viewBox={`0 0 ${tamano} ${tamano}`}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {Array.from({ length: dientes }, (_, i) => (
          <rect
            key={i}
            x={centro - anchoDiente / 2}
            y={centro - radio - altoDiente}
            width={anchoDiente}
            height={altoDiente + 2}
            rx={1.5}
            transform={`rotate(${(360 / dientes) * i} ${centro} ${centro})`}
          />
        ))}
        <circle cx={centro} cy={centro} r={radio} />
      </g>
      <circle
        cx={centro}
        cy={centro}
        r={radio * 0.45}
        fill="var(--engranaje-hueco, var(--hollin))"
      />
      <circle cx={centro} cy={centro} r={radio * 0.18} fill="currentColor" />
    </svg>
  );
}
