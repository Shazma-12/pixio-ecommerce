type ProductSwatchProps = {
  color: string;
  accent: string;
  label: string;
  className?: string;
};

export default function ProductSwatch({
  color,
  accent,
  label,
  className = "",
}: ProductSwatchProps) {
  return (
    <div
      className={`relative flex items-end overflow-hidden rounded-sm ${className}`}
      style={{ backgroundColor: color }}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-40 mix-blend-multiply"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="150" cy="40" r="90" fill={accent} fillOpacity="0.35" />
        <circle cx="20" cy="180" r="70" fill={accent} fillOpacity="0.25" />
      </svg>
      <span
        className="font-utility relative z-10 m-4 text-[10px] uppercase tracking-[0.2em]"
        style={{ color: accent }}
      >
        {label}
      </span>
    </div>
  );
}