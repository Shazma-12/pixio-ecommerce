const words = [
  "Stoneware",
  "Linen",
  "Cast Iron",
  "Lambswool",
  "Brass",
  "Olive Wood",
  "Cotton Canvas",
  "Hand-Blown Glass",
];

export default function Marquee() {
  const doubled = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-clay bg-pine py-3">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {doubled.map((w, i) => (
          <span
            key={i}
            className="font-utility text-xs uppercase tracking-[0.25em] text-linen/80"
          >
            {w} <span className="mx-4 text-linen/40">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}