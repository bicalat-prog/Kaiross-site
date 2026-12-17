"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, primaryCta } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Fermer le menu à chaque navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Passage en largeur bureau (≥ 64rem, point de rupture lg) : le panneau mobile
  // est masqué par CSS, il faut donc aussi le fermer pour libérer le défilement.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    onChange();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open]);

  // Menu mobile : verrouillage du défilement, Échap, piège de focus
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [toggle, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-(--duration-base)",
          scrolled || open ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "border-b border-transparent",
        )}
      >
        <div className="container-site flex h-18 items-center justify-between gap-6">
          <Link href="/" className="relative z-10 -m-2 p-2" aria-label={`${siteConfig.name} — accueil`}>
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center px-4 text-[0.95rem] transition-colors duration-(--duration-fast)",
                        active ? "text-paper" : "text-mineral hover:text-paper",
                      )}
                    >
                      {item.label}
                      {active && <span aria-hidden="true" className="absolute inset-x-4 bottom-2 h-px bg-electric" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href={primaryCta.href} className="min-h-11 px-5">
                {primaryCta.label}
              </ButtonLink>
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="js-only relative z-10 -mr-2 inline-flex size-12 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 block h-px w-6 bg-paper transition-transform duration-(--duration-base) ease-(--ease-out-expo)",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-px bg-paper transition-all duration-(--duration-base) ease-(--ease-out-expo)",
                    open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Sans JavaScript, le bouton menu ne peut pas fonctionner : liens affichés directement. */}
        <nav aria-label="Navigation principale" className="nojs-only border-t border-line lg:hidden">
          <ul className="container-site flex flex-wrap gap-x-5 gap-y-1 py-2">
            {[...mainNav, { label: "Contact", href: "/contact" }, primaryCta].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-[0.95rem] text-paper/85 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hors du <header> : son backdrop-filter créerait un bloc conteneur pour position:fixed */}
      <AnimatePresence>
        {open && (
          <m.div
            ref={menuRef}
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t border-line bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Navigation mobile" className="container-site flex min-h-full flex-col justify-between gap-12 pt-10 pb-10">
              <ul className="flex flex-col">
                {[{ label: "Accueil", href: "/" }, ...mainNav, { label: "Contact", href: "/contact" }].map((item, i) => {
                  const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
                  return (
                    <m.li
                      key={item.href}
                      className="border-b border-line"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className="flex items-baseline justify-between py-5 text-[2rem] leading-none tracking-tight"
                      >
                        <span className={active ? "text-paper" : "text-paper/80"}>{item.label}</span>
                        <span className="eyebrow text-mineral">{String(i + 1).padStart(2, "0")}</span>
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
              <div className="flex flex-col gap-6">
                <ButtonLink href={primaryCta.href} onClick={close} className="w-full">
                  {primaryCta.label}
                </ButtonLink>
                <p className="text-sm text-mineral">{siteConfig.tagline}</p>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
