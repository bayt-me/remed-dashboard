"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Mail, Menu, X } from "lucide-react";
import { NAV_LINKS, PARTNER_INVITE_MAILTO } from "./constants";
import { Logo } from "./shared";

const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));

export function Navbar({ dashboardHref }: { dashboardHref: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(Math.round(ratio));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: [0, 0.15, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`remed-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="remed-nav-block remed-nav-left">
          <a
            href="#top"
            className="remed-nav-logo rounded-full p-0.5 transition-transform duration-300 hover:scale-[1.02]"
            aria-label="REMED home"
          >
            <Logo markClassName="h-8 w-8" />
          </a>

          <nav aria-label="Primary navigation" className="remed-nav-links">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`remed-nav-link group ${
                    isActive
                      ? "bg-surface-variant font-bold text-ink"
                      : ""
                  }`}
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-1.5 bg-primary"
                        : "w-0 bg-transparent group-hover:w-1.5 group-hover:bg-outline"
                    }`}
                    aria-hidden="true"
                  />
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-progress" aria-hidden="true">
            <div
              className="nav-progress-bar"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>

        <div className="remed-nav-block remed-nav-actions">
          <a
            href={PARTNER_INVITE_MAILTO}
            className="remed-nav-secondary"
            aria-label="Request a REMED partner invite"
          >
            <Mail className="h-4 w-4 text-primary" />
            Request Invite
          </a>

          <Link href={dashboardHref} className="remed-nav-cta">
            <span className="sm:hidden">Dashboard</span>
            <span className="hidden sm:inline">Go to Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="remed-nav-icon lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="fixed inset-0 z-40 cursor-default bg-ink/25 backdrop-blur-[2px] lg:hidden"
          />

          <div
            id="mobile-navigation"
            className="remed-nav-mobile nav-shell lg:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active === link.href
                      ? "bg-surface-variant text-ink"
                      : "text-ink-muted hover:bg-surface-variant hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active === link.href ? "bg-primary" : "bg-transparent"
                    }`}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="my-2 h-px bg-hairline" />

            <div className="mt-2 grid gap-2">
              <Link
                href={dashboardHref}
                onClick={closeMenu}
                className="btn btn-primary w-full"
              >
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={PARTNER_INVITE_MAILTO}
                onClick={closeMenu}
                className="btn btn-secondary w-full"
              >
                <Mail className="h-4 w-4" />
                Request Partner Invite
              </a>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
