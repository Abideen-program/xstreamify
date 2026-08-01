"use client";

import { useState } from "react";
import Image from "next/image";

const LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Why X-Streamify", href: "#why-xstreamify" },
  { label: "FAQ", href: "#faq-section" },
  { label: "Business", href: "#" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink/90 backdrop-blur-md">
      <nav className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-4 sm:px-8 md:h-[74px]">
        <a href="#" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="X-Streamify"
            width={905}
            height={212}
            priority
            className="h-7 w-auto sm:h-8 md:h-9"
          />
        </a>

        <div className="hidden items-center gap-8 text-sm text-paper/70 md:flex">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} className="transition-colors hover:text-paper">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#early-access"
            className="hidden whitespace-nowrap rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-brand-red-light sm:inline-flex"
          >
            Get Early Access
          </a>
          <a
            href="#early-access"
            className="inline-flex whitespace-nowrap rounded-full bg-brand-red px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-brand-red-light sm:hidden"
          >
            Join
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-line-dark text-paper md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M2 2L16 16M16 2L2 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path d="M1 4H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M1 9H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path
                    d="M1 14H17"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line-dark bg-ink px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-[15px] text-paper/80 transition-colors hover:bg-ink-soft hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
