import { Reveal } from "@/components/Reveal";
import { METHOD_STAGES } from "@/data/content";

export function Method() {
  return (
    <section id="method" className="scroll-mt-16 bg-obsidian text-ivory">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage">04 — The ARC method</p>
          <h2 className="mt-6 max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Knowledge before intervention.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ivory/60">
            Every discipline follows the same disciplined loop — understanding first, action second.
          </p>
        </Reveal>

        <div className="mt-16 hidden lg:block">
          <div className="relative grid grid-cols-4 gap-8">
            <div className="absolute inset-x-0 top-[5px] h-px bg-ivory/15" aria-hidden />
            {METHOD_STAGES.map((stage, i) => (
              <Reveal key={stage.number} delay={i * 130}>
                <div className="relative pr-6">
                  <span className="relative block h-[11px] w-[11px] rounded-full bg-sage ring-4 ring-obsidian" />
                  <p className="mt-6 font-mono text-xs tracking-[0.25em] text-sage">{stage.number}</p>
                  <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight">{stage.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/60">{stage.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 border-l border-ivory/15 pl-8 lg:hidden">
          {METHOD_STAGES.map((stage, i) => (
            <Reveal key={stage.number} delay={i * 100}>
              <div className="relative pb-10 last:pb-0">
                <span className="absolute -left-[37px] top-1 block h-[11px] w-[11px] rounded-full bg-sage ring-4 ring-obsidian" />
                <p className="font-mono text-xs tracking-[0.25em] text-sage">{stage.number}</p>
                <h3 className="mt-2 font-heading text-xl font-bold tracking-tight">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">{stage.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
