import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section className="grain bg-obsidian text-ivory">
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-28 text-center lg:px-10 lg:py-36">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage">09 — Begin</p>
          <h2 className="mt-7 max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Your development starts with understanding.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/60">
            Explore the science behind aesthetics, health and personal development.
          </p>
          <Link href="#pricing"
            className="group mt-11 inline-flex items-center gap-3 bg-ivory px-9 py-4 text-sm font-semibold text-obsidian transition-colors hover:bg-ivory-dim">
            Explore ARC — $25
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
