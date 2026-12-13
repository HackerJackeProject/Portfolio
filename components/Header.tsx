"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="fixed inset-x-3 top-3 z-40 mx-auto max-w-6xl rounded-2xl border border-line bg-bg/80 backdrop-blur-xl">
      <nav aria-label="Main" className="flex h-14 items-center justify-between px-5">
        <Link href="/" onClick={() => setOpen(false)} className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <ul className="hidden gap-7 text-sm text-muted md:flex">
          {nav.map((n) => (
            <li key={n.href}><Link href={n.href} className="transition-colors hover:text-ink">{n.label}</Link></li>
          ))}
        </ul>
        <button type="button" className="rounded-md border border-line px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-2 md:hidden">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} onClick={() => setOpen(false)} className="block py-3 text-muted">{n.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
