"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PRICING_INCLUDED } from "@/data/content";

export function Pricing() {
  const [demoNote, setDemoNote] = useState(false);

  return (
    <section id="pricing" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">08 — Enrollment</p>
          <h2 className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            One academy. Every discipline.
          </h2>
          <p className="mt-5 text-lg text-obsidian/70">
            Get access to the complete ARC educational curriculum with a single payment.
          </p>
        </Reveal>

        <Reveal delay={150} className="mx-auto mt-14 max-w-3xl">
          <div className="grid overflow-hidden border border-obsidian bg-white md:grid-cols-[1fr_1.25fr]">
            <div className="flex flex-col justify-between bg-obsidian p-8 text-ivory lg:p-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ivory/50">One-time payment</p>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="font-heading text-6xl font-extrabold tracking-tight">$25</span>
                  <span className="font-mono text-sm text-ivory/50">USD</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory/60">
                  Full access to the complete curriculum. No subscription.
                </p>
              </div>
              <button onClick={() => setDemoNote(true)}
                className="mt-10 inline-flex h-12 w-full items-center justify-center bg-ivory text-sm font-semibold text-obsidian transition-colors hover:bg-ivory-dim">
                Get full access
              </button>
            </div>
            <div className="p-8 lg:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-obsidian/50">Included</p>
              <ul className="mt-5 space-y-3.5">
                {PRICING_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check size={15} className="mt-0.5 shrink-0 text-sage-deep" />
                    <span className="text-obsidian/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {demoNote && (
            <p className="mx-auto mt-5 max-w-md border border-dashed border-obsidian/30 p-4 text-center font-mono text-[11px] uppercase tracking-[0.15em] text-obsidian/55">
              Demo — checkout is not connected. ARC is a product concept; no payment is processed.
            </p>
          )}
          <p className="mt-6 text-center text-xs leading-relaxed text-obsidian/50">
            Educational content only. ARC does not replace individual medical or professional advice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
