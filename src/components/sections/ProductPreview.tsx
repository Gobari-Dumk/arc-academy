import { Check, Play, BookOpen } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FACIAL_MODULES = [
  { title: "Facial thirds & proportion", done: true },
  { title: "Skeletal structure basics", done: true },
  { title: "Soft tissue & harmony", done: true },
  { title: "Frontal analysis protocol", done: false, current: true },
  { title: "Profile & three-quarter view", done: false },
];

export function ProductPreview() {
  return (
    <section id="preview" className="scroll-mt-16 border-y border-obsidian/10 bg-ivory-dim/60">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">07 — The learning experience</p>
          <h2 className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            A preview of the student interface.
          </h2>
          <p className="mt-5 text-lg text-obsidian/70">
            Structured modules, tracked progress and knowledge checks — one calm place for the whole curriculum.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-14">
          <div className="overflow-hidden rounded-sm border border-obsidian/15 bg-white shadow-[0_30px_80px_-40px_rgba(23,25,22,0.35)]">
            <div className="flex items-center justify-between border-b border-obsidian/10 bg-obsidian px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/50">app.arc.academy — interface preview</span>
            </div>

            <div className="grid lg:grid-cols-[220px_1fr_280px]">
              <aside className="hidden border-r border-obsidian/10 p-6 lg:block">
                <p className="font-heading text-lg font-extrabold tracking-tight">ARC<span className="text-sage-deep">.</span></p>
                <nav className="mt-8 space-y-1 text-sm">
                  {([["Dashboard", true], ["Curriculum", false], ["Evidence Files", false], ["Resources", false]] as [string, boolean][]).map(([label, active]) => (
                    <p key={label} className={`rounded-sm px-3 py-2 ${active ? "bg-obsidian text-ivory" : "text-obsidian/60"}`}>{label}</p>
                  ))}
                </nav>
                <div className="mt-10 border-t border-obsidian/10 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-obsidian/45">Overall progress</p>
                  <div className="mt-2 h-1 w-full bg-obsidian/10"><div className="h-full w-[12%] bg-obsidian" /></div>
                  <p className="mt-2 font-mono text-[11px] text-obsidian/55">12 / 96 modules</p>
                </div>
              </aside>

              <div className="p-6 lg:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage-deep">Continue learning</p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-heading text-2xl font-bold tracking-tight">Facial Aesthetics</h3>
                  <p className="font-mono text-xs text-obsidian/55">3 / 8 modules completed</p>
                </div>
                <div className="mt-3 h-1 w-full bg-obsidian/10"><div className="h-full w-[37.5%] bg-obsidian" /></div>

                <ul className="mt-6 space-y-1">
                  {FACIAL_MODULES.map((m) => (
                    <li key={m.title} className={`flex items-center justify-between border px-4 py-3 text-sm ${m.current ? "border-obsidian bg-ivory" : "border-obsidian/10"}`}>
                      <span className={m.done ? "text-obsidian/50 line-through" : "text-obsidian/85"}>{m.title}</span>
                      {m.done ? (
                        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sage-deep"><Check size={13} /> Done</span>
                      ) : m.current ? (
                        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider"><Play size={13} /> Current</span>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-obsidian/40">Locked</span>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[["Nutrition Maxxing", "Not started"], ["Physique Maxxing", "Not started"]].map(([name, status]) => (
                    <div key={name} className="border border-obsidian/10 p-4">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-obsidian/45">{status}</p>
                      <div className="mt-3 h-1 w-full bg-obsidian/10" />
                    </div>
                  ))}
                </div>
              </div>

              <aside className="hidden border-l border-obsidian/10 p-6 lg:block">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-obsidian/55">
                  <BookOpen size={13} /> Learning library
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-obsidian/70">
                  {["Transcripts", "Annotated diagrams", "Reference library", "Worksheets"].map((item) => (
                    <li key={item} className="border-b border-obsidian/10 pb-2.5">{item}</li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-obsidian/55">Knowledge checks</p>
                <ul className="mt-4 space-y-2.5 text-sm text-obsidian/70">
                  {[["Module 1 check", "Passed"], ["Module 2 check", "Passed"], ["Module 4 check", "Upcoming"]].map(([a, b]) => (
                    <li key={a} className="flex justify-between border-b border-obsidian/10 pb-2.5">
                      <span>{a}</span>
                      <span className={`font-mono text-[10px] uppercase tracking-wider ${b === "Passed" ? "text-sage-deep" : "text-obsidian/40"}`}>{b}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-obsidian/40">
            Visual demonstration with sample data — not a functional student portal
          </p>
        </Reveal>
      </div>
    </section>
  );
}
