import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DISCIPLINES, type Discipline } from "@/data/content";

const TONES: Record<Discipline["tone"], { panel: string; ink: string; meta: string; border: string }> = {
  obsidian: { panel: "bg-obsidian", ink: "text-ivory", meta: "text-ivory/50", border: "border-obsidian" },
  stone: { panel: "bg-stone/35", ink: "text-obsidian", meta: "text-obsidian/55", border: "border-obsidian/15" },
  sage: { panel: "bg-sage/25", ink: "text-obsidian", meta: "text-obsidian/55", border: "border-obsidian/15" },
  line: { panel: "bg-white", ink: "text-obsidian", meta: "text-obsidian/55", border: "border-obsidian/15" },
};

function DisciplineCard({ d, index }: { d: Discipline; index: number }) {
  const tone = TONES[d.tone];
  const Icon = d.icon;
  const wide = d.span.includes("7");
  return (
    <Reveal delay={(index % 3) * 90} className={d.span}>
      <article className={`grain group relative flex h-full flex-col justify-between overflow-hidden ${tone.panel} ${tone.ink} ${tone.border} border p-7 transition-all duration-300 hover:-translate-y-0.5 lg:p-9`}>
        <div className={`pointer-events-none absolute -bottom-10 -right-8 transition-transform duration-500 group-hover:scale-105 ${wide ? "opacity-[0.12]" : "opacity-[0.09]"}`}>
          <Icon size={wide ? 260 : 190} strokeWidth={0.7} />
        </div>
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className={`font-mono text-xs tracking-[0.2em] ${tone.meta}`}>{d.number}</span>
            <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${tone.meta}`}>Discipline</span>
          </div>
          <h3 className="mt-16 font-heading text-2xl font-bold tracking-tight lg:text-[1.7rem]">{d.name}</h3>
          <p className={`mt-3 max-w-md text-sm leading-relaxed ${tone.ink} opacity-75`}>{d.description}</p>
        </div>
        <div className="relative mt-10 flex items-center justify-between">
          <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${tone.meta}`}>Syllabus coming soon</span>
          <span className="flex h-9 w-9 items-center justify-center border border-current opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </article>
    </Reveal>
  );
}

export function Curriculum() {
  return (
    <section id="curriculum" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">03 — The curriculum</p>
          <h2 className="mt-6 max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            A complete education in self-development.
          </h2>
          <p className="mt-5 text-lg text-obsidian/70">Ten interconnected disciplines. One comprehensive framework.</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {DISCIPLINES.map((d, i) => <DisciplineCard key={d.number} d={d} index={i} />)}
        </div>
      </div>
    </section>
  );
}
