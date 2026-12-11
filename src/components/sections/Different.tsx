import { Reveal } from "@/components/Reveal";
import { DIFFERENCES } from "@/data/content";

export function Different() {
  return (
    <section id="different" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">06 — What makes ARC different</p>
          <h2 className="mt-6 max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            An informed approach to physical development.
          </h2>
        </Reveal>
        <div className="mt-14 border-t border-obsidian/15">
          {DIFFERENCES.map((item, i) => (
            <Reveal key={item.number} delay={i * 80}>
              <div className="grid gap-2 border-b border-obsidian/15 py-7 transition-colors hover:bg-white/70 sm:grid-cols-[80px_1fr_1.2fr] sm:items-baseline sm:gap-8">
                <span className="font-mono text-sm text-sage-deep">{item.number}</span>
                <h3 className="font-heading text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-obsidian/70">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
