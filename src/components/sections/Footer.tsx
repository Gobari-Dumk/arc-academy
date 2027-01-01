import Link from "next/link";

const NAV = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "Our Method", href: "#method" },
  { label: "Evidence Files", href: "#evidence" },
  { label: "About", href: "#intro" },
  { label: "FAQ", href: "#evidence" },
  { label: "Contact", href: "mailto:hello@example.com" },
];

const LEGAL = ["Privacy Policy", "Terms of Service", "Educational Disclaimer"];

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-obsidian text-ivory">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <p className="font-heading text-2xl font-extrabold tracking-tight">ARC<span className="text-sage">.</span></p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.3em] text-ivory/50">The science of becoming.</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/45">
            An evidence-informed education in physical presentation and personal development.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ivory/40">Navigation</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-ivory/65 transition-colors hover:text-ivory">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ivory/40">Legal — placeholders</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {LEGAL.map((item) => (
              <li key={item}><span className="cursor-not-allowed text-ivory/45">{item}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.15em] text-ivory/40 sm:flex-row sm:justify-between lg:px-10">
          <span>© 2026 ARC Education.</span>
          <span>Product concept — landing page demonstration</span>
        </div>
      </div>
    </footer>
  );
}
