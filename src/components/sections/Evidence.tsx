"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { EVIDENCE_TOPICS } from "@/data/content";

export function Evidence() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [demoNote, setDemoNote] = useState(false);

  return (
    <section id="evidence" className="scroll-mt-16 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">05 — The evidence files</p>
            <h2 className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Not everything trending is worth following.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-obsidian/70">
              The internet is full of aesthetic claims, experimental practices and conflicting information.
              ARC examines controversial topics through scientific evidence, biological mechanisms and risk assessment.
            </p>
            <button onClick={() => setDemoNote(true)}
              className="group mt-8 inline-flex h-12 items-center gap-2 bg-obsidian px-7 text-sm font-medium text-ivory transition-colors hover:bg-obsidian-soft">
              Explore the evidence <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            {demoNote && (
              <p className="mt-4 max-w-sm border border-dashed border-obsidian/30 p-4 font-mono text-[11px] uppercase tracking-[0.15em] text-obsidian/55">
                Demo — the full Evidence Files ship with the platform. Expand a topic below for its assessment.
              </p>
            )}
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <div className="border-t border-obsidian/15">
              {EVIDENCE_TOPICS.map((topic, i) => {
                const open = openId === topic.id;
                return (
                  <div key={topic.id} className="border-b border-obsidian/15">
                    <button onClick={() => setOpenId(open ? null : topic.id)} aria-expanded={open}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:bg-ivory/60">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-xs text-sage-deep">{String(i + 1).padStart(2, "0")}</span>
                          <h3 className="font-heading text-lg font-bold tracking-tight">{topic.name}</h3>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-obsidian/65">{topic.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {topic.tags.map((tag) => (
                            <span key={tag} className="border border-obsidian/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-obsidian/55">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <ChevronDown size={17} className={`mt-1 shrink-0 text-obsidian/50 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && (
                      <div className="pb-7 sm:pl-9">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-deep">Assessment — {topic.verdict}</p>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-obsidian/75">{topic.assessment}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-obsidian/40">
              Educational overviews — not medical advice. Full reviews with citations ship with the platform.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
