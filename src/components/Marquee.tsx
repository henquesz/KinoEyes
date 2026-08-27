const words = [
  "Editorial",
  "Documental",
  "Retrato",
  "Rua",
  "Cultura",
  "35mm",
  "Luz natural",
  "Contra-luz",
];

export default function Marquee() {
  const doubled = [...words, ...words];

  return (
    <div className="relative overflow-hidden border-y border-line bg-ink py-5">
      <div className="marquee-track">
        {doubled.map((word, i) => (
          <span
            key={i}
            className="flex items-center gap-8 whitespace-nowrap px-4"
          >
            <span className="font-display text-2xl italic text-bone/90 md:text-3xl">
              {word}
            </span>
            <span aria-hidden className="text-red">
              ○
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
