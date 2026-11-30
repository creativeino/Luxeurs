import { Sparkle } from "lucide-react";

const messages = [
  "Complimentary delivery on orders over PKR 8,000",
  "Winter '26 — the new edit has landed",
  "Easy exchange within 14 days",
  "Hand-finished in Karachi, worn everywhere",
];

export function AnnouncementBar() {
  return (
    <div className="overflow-hidden bg-ink text-paper">
      <div className="relative flex h-9 items-center">
        <div className="animate-marquee flex w-max items-center whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {messages.map((message) => (
                <span
                  key={`${copy}-${message}`}
                  className="flex items-center text-[9px] uppercase tracking-[0.24em] text-paper/75"
                >
                  <span className="px-8">{message}</span>
                  <Sparkle className="size-2.5 text-gold-soft" strokeWidth={1.5} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
