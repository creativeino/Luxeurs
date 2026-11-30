const words = [
  "Winter '26",
  "Embroidered Khaddar",
  "Co-ord Sets",
  "Festive Formals",
  "Hand-finished",
  "Raw Silk Kaftaans",
  "Orhni & Stoles",
];

export function EditorialMarquee() {
  return (
    <div className="overflow-hidden border-b border-border bg-oxblood py-4 text-paper md:py-5">
      <div className="animate-marquee-slow flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {words.map((word) => (
              <span key={`${copy}-${word}`} className="flex items-center">
                <span className="px-6 font-display text-[22px] italic leading-none text-paper/90 md:px-10 md:text-[28px]">
                  {word}
                </span>
                <span className="text-[10px] text-gold-soft">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
