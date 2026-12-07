"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";
import { INSTITRACE_URL } from "@/lib/institrace";
import { WELLTENDERED_URL } from "@/lib/welltendered";

/** The two businesses first, each on its own site, then the company's own two pages. */
const links: { name: string; href: string; out?: boolean }[] = [
  { name: "Institrace", href: INSTITRACE_URL, out: true },
  { name: "Well Tendered", href: WELLTENDERED_URL, out: true },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

/**
 * The masthead: the wordmark and four links. Under 820px the links fold into a Menu button (a details element, so it
 * opens without script); the script only closes it again, on a new page, on Escape or on a press outside it.
 */
export default function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    menu.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const close = (e: Event) => {
      const el = menu.current;
      if (!el || !el.open) return;
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !el.contains(e.target as Node)) el.removeAttribute("open");
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);

  const link = (l: (typeof links)[number]) =>
    l.out ? (
      <a key={l.name} className="out" href={l.href} target="_blank" rel="noopener noreferrer">
        {l.name}
      </a>
    ) : (
      <Link key={l.name} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
        {l.name}
      </Link>
    );

  return (
    <header className="top">
      <Link href="/" className="wm" aria-label="Churchtown Media, home">
        <Wordmark />
      </Link>
      <nav aria-label="Main">{links.map(link)}</nav>
      <details className="menu" ref={menu}>
        <summary>Menu</summary>
        <div className="drop">{links.map(link)}</div>
      </details>
    </header>
  );
}
