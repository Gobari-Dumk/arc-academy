"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#curriculum", label: "Curriculum" },
  { href: "#method", label: "Our Method" },
  { href: "#evidence", label: "Evidence" },
  { href: "#intro", label: "About" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-obsidian/10 bg-ivory/90 backdrop-blur" : "bg-transparent"
      }`}>
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="#top" className="font-heading text-xl font-extrabold tracking-tight">ARC<span className="text-sage-deep">.</span></Link>

          <div className="hidden items-center gap-10 lg:flex">
            <ul className="flex items-center gap-8">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-obsidian/65 transition-colors hover:text-obsidian">{l.label}</Link>
                </li>
              ))}
            </ul>
            <Link href="#pricing" className="inline-flex h-10 items-center bg-obsidian px-5 text-sm font-medium text-ivory transition-colors hover:bg-obsidian-soft">
              Explore ARC
            </Link>
          </div>

          <button className="flex h-10 w-10 items-center justify-center lg:hidden" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 top-16 z-40 flex flex-col bg-ivory px-6 pt-10 lg:hidden">
          <ul className="space-y-2">
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: `${i * 60}ms` }}>
                <Link href={l.href} onClick={() => setOpen(false)}
                  className="block border-b border-obsidian/10 py-4 font-heading text-3xl font-bold tracking-tight">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="#pricing" onClick={() => setOpen(false)}
            className="mt-10 inline-flex h-12 items-center justify-center bg-obsidian text-sm font-medium text-ivory">
            Explore ARC
          </Link>
        </div>
      )}
    </>
  );
}
