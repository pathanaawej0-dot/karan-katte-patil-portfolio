"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "होम", labelEn: "Home" },
  { href: "/collabs", label: "Collabs", labelEn: "Collabs" },
  { href: "/reels", label: "रील्स", labelEn: "Reels" },
  { href: "/about", label: "About", labelEn: "About" },
  { href: "/contact", label: "संपर्क", labelEn: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md shadow-[var(--shadow-2)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Top cha vishay — Home"
          >
            <div className="w-8 h-8 rounded-lg bg-maroon-500 flex items-center justify-center text-white font-display font-bold text-sm group-hover:scale-105 transition-transform">
              टी
            </div>
            <span className="font-display font-semibold text-foreground tracking-tight hidden sm:block">
              Top cha vishay
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? "text-maroon-500 bg-maroon-50"
                      : "text-foreground/70 hover:text-foreground hover:bg-surface-variant"
                  }`}
                >
                  <span className="marathi">{link.label}</span>
                  <span className="text-xs text-foreground/40 ml-1.5 font-sans">
                    {link.labelEn}
                  </span>
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-maroon-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://instagram.com/karan_kattepatil_777"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-maroon-500 text-white text-sm font-medium hover:bg-maroon-600 transition-colors shadow-[var(--shadow-2)]"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.227-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 3.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              <span className="hidden lg:inline">Follow</span>
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-surface-variant transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 animate-fade-in-up">
            <div className="flex flex-col gap-1 bg-surface-variant rounded-2xl p-2 shadow-[var(--shadow-3)]">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? "bg-maroon-500 text-white"
                        : "text-foreground/80 hover:bg-surface"
                    }`}
                  >
                    <span className="marathi">{link.label}</span>{" "}
                    <span className="text-xs opacity-60 font-sans">{link.labelEn}</span>
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mx-2 mt-1 px-4 py-3 rounded-xl bg-maroon-500 text-white text-sm font-semibold text-center hover:bg-maroon-600 transition-colors"
              >
                Book a Collab
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
