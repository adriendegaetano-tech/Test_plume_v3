"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const easing = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy"
    >
      <Image
        src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=2400&auto=format&fit=crop"
        alt="Vue élégante du front de mer de Trouville-sur-Mer au crépuscule"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-navy-900/60" />
      <div className="absolute inset-0 bg-grain mix-blend-overlay" />

      <div className="container relative z-10 pb-24 pt-40 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          className="text-xs font-medium uppercase tracking-widest2 text-brass"
        >
          Trouville-sur-Mer · Côte Fleurie
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: easing }}
          className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl md:text-7xl"
        >
          La Plume des Mers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: easing }}
          className="mt-6 max-w-xl text-lg text-cream/85 md:text-xl"
        >
          Une adresse d&apos;exception où l&apos;élégance normande épouse
          l&apos;esprit du grand large.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: easing }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button asChild size="lg" variant="brass">
            <a href="#presentation">Découvrir</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-cream/40 text-cream hover:bg-cream hover:text-navy"
          >
            <a href="#localisation" className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Nous trouver
            </a>
          </Button>
        </motion.div>
      </div>

      <motion.a
        href="#presentation"
        aria-label="Défiler vers le bas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 1 },
          y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/70 transition-colors hover:text-brass"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
