import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const PRINCIPLES = [
  { number: "01", text: "Understand the fundamentals." },
  { number: "02", text: "Evaluate the evidence." },
  { number: "03", text: "Develop sustainably." },
];

function AnatomyPlate() {
  return (
    <figure className="grain relative aspect-[4/5] overflow-hidden border border-obsidian/15 bg-[#E7E3D8]">
      <svg viewBox="0 0 360 450" className="absolute inset-0 h-full w-full" aria-hidden>
        <ellipse cx="180" cy="200" rx="92" ry="122" fill="none" stroke="#171916" strokeWidth="1.6" opacity="0.8" />
        <line x1="180" y1="60" x2="180" y2="356" stroke="#85867E" strokeWidth="0.7" strokeDasharray="3 5" />
        {[128, 200, 268, 322].map((y, i) => (
          <g key={y}>
            <line x1="70" y1={y} x2="290" y2={y} stroke="#85867E" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.65" />
            <text x="58" y={y + 3} fontFamily="var(--font-geist-mono)" fontSize="8.5" fill="#85867E" textAnchor="end">{["I", "II", "III", "IV"][i]}</text>
          </g>
        ))}
        <path d="M138 178 Q154 168 170 178" fill="none" stroke="#171916" strokeWidth="1.6" opacity="0.8" />
        <path d="M190 178 Q206 168 222 178" fill="none" stroke="#171916" strokeWidth="1.6" opacity="0.8" />
        <path d="M180 190 L176 258 Q180 264 186 258" fill="none" stroke="#171916" strokeWidth="1.4" opacity="0.75" />
        <path d="M154 292 Q180 304 206 292" fill="none" stroke="#171916" strokeWidth="1.6" opacity="0.8" />
        <circle cx="180" cy="200" r="150" fill="none" stroke="#7E8069" strokeWidth="0.9" strokeDasharray="1 6" opacity="0.9" />
        <text x="180" y="416" fontFamily="var(--font-geist-mono)" fontSize="9.5" fill="#7E8069" textAnchor="middle" letterSpacing="2">CANON 1 : 1.618</text>
      </svg>
      <figcaption className="absolute inset-x-0 bottom-0 border-t border-obsidian/15 bg-ivory/80 px-5 py-3 backdrop-blur-sm">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-obsidian/60">Fig. 02 — Frontal canon study</span>
      </figcaption>
    </figure>
  );
}

export function BrandIntro() {
  return (
    <section id="intro" className="scroll-mt-16 bg-white">
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10 lg:py-32">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage-deep">02 — The premise</p>
            <h2 className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Beyond trends.<br />Beyond temporary fixes.
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-obsidian/70">
              Physical development is more complex than internet trends suggest. ARC brings together the
              science, principles and practical disciplines behind aesthetic development into one
              structured learning experience.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-12">
            <ul className="space-y-4 border-t border-obsidian/15">
              {PRINCIPLES.map((p) => (
                <li key={p.number} className="flex items-baseline gap-5 border-b border-obsidian/15 py-4">
                  <span className="font-mono text-xs text-sage-deep">{p.number}</span>
                  <span className="font-medium">{p.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={250} className="mt-8">
            <Link href="#method" className="font-mono text-[11px] uppercase tracking-[0.2em] text-obsidian/60 transition-colors hover:text-obsidian">
              Read our methodology →
            </Link>
          </Reveal>
        </div>
        <Reveal delay={200} className="lg:col-span-5 lg:col-start-8">
          <AnatomyPlate />
        </Reveal>
      </div>
    </section>
  );
}
