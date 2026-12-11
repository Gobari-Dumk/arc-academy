"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const STAGES = ["UNDERSTAND", "DEVELOP", "REFINE"];

function ProgressionIndicator() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % STAGES.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-8 border-t border-obsidian/15 pt-5">
      {STAGES.map((stage, i) => (
        <div key={stage} className="flex items-center gap-2.5 transition-opacity duration-500" style={{ opacity: active === i ? 1 : 0.3 }}>
          <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${active === i ? "bg-sage-deep" : "bg-obsidian/30"}`} />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
            0{i + 1} {stage}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Engraving-style proportion study — designed to be replaced by commissioned photography. */
function FigurePanel() {
  return (
    <figure className="grain relative h-full min-h-[440px] overflow-hidden border border-obsidian/15 bg-[#E7E3D8] lg:min-h-[560px]">
      <svg viewBox="0 0 360 480" className="absolute inset-0 h-full w-full" aria-hidden>
        {[130, 208, 308, 394].map((y, i) => (
          <g key={y}>
            <line x1="48" y1={y} x2="316" y2={y} stroke="#85867E" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.6" />
            <text x="322" y={y + 4} fontFamily="var(--font-geist-mono)" fontSize="9" fill="#85867E">{["I", "II", "III", "IV"][i]}</text>
          </g>
        ))}
        <line x1="114" y1="96" x2="114" y2="420" stroke="#85867E" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.5" />
        <g fill="none" stroke="#171916" strokeWidth="2" strokeLinecap="round" opacity="0.85">
          <path d="M236 52 C168 48 128 96 124 152 C121 196 136 224 130 248 C126 265 112 272 114 284 C116 295 132 294 136 308 C139 320 128 328 134 338 C141 347 158 344 162 358 C165 370 158 384 176 394 C190 401 206 394 214 406 C232 428 246 440 252 480" />
          <path d="M236 52 C288 66 310 116 306 168 C303 214 288 246 292 288 C295 322 288 368 268 480" />
          <path d="M138 192 C154 182 178 182 196 190" />
          <path d="M150 208 C160 202 174 202 184 208" opacity="0.7" />
          <path d="M236 236 C252 230 260 244 252 262 C246 274 236 276 230 268" opacity="0.7" />
        </g>
        <g stroke="#171916" strokeWidth="0.8" opacity="0.16">
          <path d="M186 296 L216 326" /><path d="M178 312 L206 340" /><path d="M172 330 L198 356" />
          <path d="M236 396 L262 424" /><path d="M228 416 L254 444" /><path d="M220 438 L246 466" />
          <path d="M262 120 L292 150" /><path d="M270 146 L298 176" />
        </g>
        {[[114, 130], [114, 208], [114, 308], [114, 394]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="none" stroke="#171916" strokeWidth="1" opacity="0.6" />
        ))}
      </svg>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-obsidian/15 bg-ivory/80 px-5 py-3 backdrop-blur-sm">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-obsidian/60">Fig. 01 — Study of proportion</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-obsidian/40">Reference: facial thirds</span>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">The Aesthetic Development Academy</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-7 font-heading text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              Become the most <span className="text-ash">developed</span> version of yourself.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-obsidian/70">
              A comprehensive education in facial aesthetics, physique development, nutrition, grooming
              and the science of physical self-improvement.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="#curriculum"
                className="inline-flex h-12 items-center gap-2 bg-obsidian px-7 text-sm font-medium text-ivory transition-colors hover:bg-obsidian-soft">
                Explore the curriculum <ArrowRight size={15} />
              </Link>
              <Link href="#method" className="group inline-flex items-center gap-2 text-sm font-medium text-obsidian/75 transition-colors hover:text-obsidian">
                Discover our methodology
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={400} className="mt-14 max-w-md">
            <ProgressionIndicator />
          </Reveal>
        </div>

        <Reveal delay={250} className="lg:col-span-6">
          <FigurePanel />
        </Reveal>
      </div>

      <div className="border-y border-obsidian/10">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-3 px-6 py-5 lg:px-10">
          {["Evidence-informed", "Ten disciplines", "One structured curriculum", "One-time access"].map((item) => (
            <span key={item} className="font-mono text-[11px] uppercase tracking-[0.18em] text-obsidian/55">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
