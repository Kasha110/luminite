const items = [
  "Atelier Zurich → Worldwide",
  "Complimentary Carbon-Neutral Courier",
  "New · VELVETIS 03 — Rose Smoke Extrait",
  "AI Concierge · In Beta",
  "Refill Program · Circular by Design",
  "Drop 07 · Release Q3",
];

/** Silky silver ticker under the hero. Pure CSS animation. */
export function AnnouncementBar() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-white/5 bg-gradient-to-b from-obsidian/80 to-graphite/40 py-3 backdrop-blur-md">
      <div className="mask-fade-x">
        <div className="ticker-track font-mono text-[10px] uppercase tracking-widest2 text-fog">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4">
              <span className="dot bg-aurum" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
