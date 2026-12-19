"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/site";

export function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (solid) return;

    let ticking = false;
    const update = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isSolid = solid || scrolled || menuOpen;

  return (
    <header
      id="h"
      style={{
        padding: "0.9rem var(--pad)",
        top: "env(safe-area-inset-top, 0px)",
      }}
      className={`fixed left-0 right-0 z-20 flex items-center justify-between transition-colors duration-200 ${
        isSolid
          ? "bg-[#050505]/98 border-b border-[var(--line)] text-[var(--text)]"
          : "bg-transparent border-b border-transparent text-[#f1efe9]"
      }`}
    >
      <Link
        href="/"
        aria-label="Specimen Training Systems home"
        onClick={() => setMenuOpen(false)}
        className="flex items-center gap-2 sm:gap-[0.7rem] font-[var(--font-display)] text-[1.05rem] sm:text-[1.25rem] font-black uppercase tracking-[0.1em] sm:tracking-[0.14em] shrink-0"
      >
        <Image
          src="/logo.png"
          alt=""
          width={520}
          height={313}
          priority
          className="h-[36px] sm:h-[46px] w-auto"
        />
        <span>Specimen</span>
      </Link>

      <nav aria-label="Main" className="flex items-center gap-3 sm:gap-[1.8rem]">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hidden min-[901px]:inline-block text-[0.88rem] transition-colors duration-150 ${
              isSolid
                ? "text-[var(--muted)] hover:text-[var(--text)]"
                : "text-[#d4d2cc] hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href="/apply"
          onClick={() => setMenuOpen(false)}
          className="hidden min-[420px]:inline-flex btn !min-h-0 !px-[0.95rem] sm:!px-[1.2rem] !py-[0.55rem] sm:!py-[0.6rem] !text-[0.85rem] sm:!text-[0.95rem] whitespace-nowrap"
        >
          Start training
        </Link>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`min-[901px]:hidden inline-flex flex-col justify-center items-center gap-[5px] w-10 h-10 border bg-transparent cursor-pointer transition-colors ${
            isSolid
              ? "border-[var(--line)] text-[var(--text)]"
              : "border-white/30 text-[#f1efe9]"
          }`}
        >
          <span
            className={`block w-5 h-[2px] bg-current transition-transform duration-200 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-current transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-current transition-transform duration-200 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav"
          style={{ padding: "1.25rem var(--pad) 1.5rem" }}
          className="min-[901px]:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-100%)] overflow-y-auto bg-[#050505]/98 border-b border-[var(--line)] flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-[var(--font-display)] text-2xl font-black uppercase tracking-wide text-[var(--text)] hover:text-[var(--red)] transition-colors py-1 border-b border-[var(--line)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/apply"
            onClick={() => setMenuOpen(false)}
            className="btn w-full mt-1"
          >
            Start training
          </Link>
        </div>
      )}
    </header>
  );
}
