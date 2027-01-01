"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Nav() {
  const path = usePathname();
  // Remember which page the menu was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);
  const active = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header className="from-bg via-bg/80 fixed inset-x-0 top-0 z-50 bg-gradient-to-b to-transparent">
      <nav aria-label="Main" className="flex items-center justify-between px-5 py-5 mix-blend-difference sm:px-8">
        <Link href="/" className="-m-3 p-3 font-mono text-xs tracking-[0.08em] text-white sm:tracking-[0.15em]">
          {site.name}
        </Link>
        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={`link-u font-mono text-xs tracking-[0.2em] uppercase ${active(n.href) ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          className="-m-3 p-3 font-mono text-xs tracking-[0.2em] text-white uppercase lg:hidden"
          onClick={() => setOpenOn(open ? null : path)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {/* Stays mounted so it can animate closed; "invisible" keeps it away from the keyboard and screen readers. */}
      <div
        id="mobile-menu"
        className={`bg-bg fixed inset-0 -z-10 flex flex-col justify-end px-5 pb-12 transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none lg:hidden ${open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}
      >
        <ul>
          {nav.map((n, i) => (
            <li
              key={n.href}
              style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
              className={`transition duration-500 motion-reduce:transition-none ${open ? "" : "translate-y-10 opacity-0"}`}
            >
              <Link href={n.href} prefetch={open ? null : false} className="display block py-1 text-[min(15vw,3.75rem)] text-white">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
