"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { href: "#presentation", label: "L'Histoire" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#localisation", label: "Nous trouver" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium",
        scrolled
          ? "bg-cream/90 shadow-premium backdrop-blur-md dark:bg-navy-800/90"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link
          href="#accueil"
          className="group flex flex-col leading-none"
          onClick={() => setOpen(false)}
        >
          <span
            className={cn(
              "font-display text-xl tracking-wide transition-colors md:text-2xl",
              scrolled
                ? "text-navy dark:text-cream"
                : "text-cream drop-shadow-sm"
            )}
          >
            La Plume des Mers
          </span>
          <span
            className={cn(
              "text-[0.62rem] uppercase tracking-widest2 transition-colors",
              scrolled ? "text-brass" : "text-sand-200"
            )}
          >
            Trouville-sur-Mer
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors hover:text-brass",
                scrolled ? "text-navy dark:text-cream" : "text-cream"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm" variant={scrolled ? "default" : "brass"}>
            <a
              href="#localisation"
              className="inline-flex items-center gap-2"
            >
              <MapPin className="h-4 w-4" />
              Nous trouver
            </a>
          </Button>
        </div>

        <button
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full lg:hidden",
            scrolled ? "text-navy dark:text-cream" : "text-cream"
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-navy/10 bg-cream/98 backdrop-blur-md dark:bg-navy-800/98 lg:hidden"
        >
          <div className="container flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-navy transition-colors hover:bg-navy/5 dark:text-cream dark:hover:bg-cream/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between px-3">
              <ThemeToggle />
              <Button asChild size="sm">
                <a href="#localisation">Nous trouver</a>
              </Button>
            </div>
          </div>
        </motion.nav>
      )}
    </header>
  );
}
