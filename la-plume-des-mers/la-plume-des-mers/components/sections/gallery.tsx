"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types";

const IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1400&auto=format&fit=crop",
    alt: "Détail raffiné de l'établissement La Plume des Mers",
    width: 1400,
    height: 1750,
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
    alt: "Les planches de Trouville-sur-Mer au petit matin",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1400&auto=format&fit=crop",
    alt: "Ambiance chic et feutrée de la boutique",
    width: 1400,
    height: 1750,
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1400&auto=format&fit=crop",
    alt: "Vue sur le port de Trouville-sur-Mer",
    width: 1400,
    height: 1750,
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1600&auto=format&fit=crop",
    alt: "Façade normande typique du front de mer",
    width: 1600,
    height: 1067,
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=1400&auto=format&fit=crop",
    alt: "Lumière du soir sur la Côte Fleurie",
    width: 1400,
    height: 1750,
    span: "tall",
  },
];

export function Gallery() {
  return (
    <section id="galerie" className="bg-sand-100 py-24 dark:bg-navy-900 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest2 text-brass">
            Galerie
          </p>
          <h2 className="mt-4 font-display text-4xl text-navy dark:text-cream md:text-5xl">
            L&apos;esprit du lieu, en images
          </h2>
          <p className="mt-4 text-navy/60 dark:text-cream/60">
            Un aperçu de notre univers, entre intérieurs soignés et lumière
            singulière de la baie de Trouville.
          </p>
        </div>

        <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {IMAGES.map((image, i) => (
            <Dialog key={image.src}>
              <DialogTrigger asChild>
                <motion.button
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                  className={cn(
                    "group relative overflow-hidden rounded-xl",
                    image.span === "tall" && "row-span-2",
                    image.span === "wide" && "col-span-2"
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy-900/0 transition-colors duration-500 group-hover:bg-navy-900/30" />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream/0 text-cream opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:bg-cream/20 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </motion.button>
              </DialogTrigger>
              <DialogContent>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg md:aspect-[16/10]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="92vw"
                    className="object-cover"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
