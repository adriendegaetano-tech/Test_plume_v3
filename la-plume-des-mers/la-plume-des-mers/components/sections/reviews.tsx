"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PlacesData } from "@/types";

export function Reviews({ data }: { data: PlacesData }) {
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const total = data.reviews.length;

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((i) => (i + dir + total) % total);
  };

  React.useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => go(1), 7000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  const current = data.reviews[index];

  return (
    <section id="avis" className="relative overflow-hidden bg-navy py-24 text-cream md:py-32">
      <div className="absolute inset-0 bg-grain mix-blend-overlay opacity-40" />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest2 text-brass">
            Avis Google
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Ce que nos visiteurs en disent
          </h2>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="font-display text-4xl text-brass">
              {data.rating.toFixed(1)}
            </span>
            <div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < Math.round(data.rating)
                        ? "fill-brass text-brass"
                        : "fill-transparent text-cream/30"
                    )}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-cream/60">
                {data.totalReviews} avis Google
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.authorName + index}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-cream/10 bg-cream/[0.04] p-8 backdrop-blur-sm md:p-12"
            >
              <Quote className="h-8 w-8 text-brass/70" strokeWidth={1.5} />
              <p className="mt-5 text-lg leading-relaxed text-cream/90 md:text-xl">
                {current.text}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-cream/20 bg-navy-600">
                  {current.authorPhotoUrl ? (
                    <Image
                      src={current.authorPhotoUrl}
                      alt={current.authorName}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center font-display text-lg text-brass">
                      {current.authorName.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-medium">{current.authorName}</p>
                  <div className="flex items-center gap-2 text-xs text-cream/50">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-3 w-3",
                            i < current.rating
                              ? "fill-brass text-brass"
                              : "fill-transparent text-cream/30"
                          )}
                        />
                      ))}
                    </div>
                    <span>·</span>
                    <span>{current.relativeTime}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {total > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Avis précédent"
                onClick={() => go(-1)}
                className="text-cream hover:bg-cream/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="flex gap-2">
                {data.reviews.map((r, i) => (
                  <button
                    key={r.authorName + i}
                    onClick={() => {
                      setDirection(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    aria-label={`Voir l'avis ${i + 1}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-6 bg-brass" : "w-1.5 bg-cream/25"
                    )}
                  />
                ))}
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Avis suivant"
                onClick={() => go(1)}
                className="text-cream hover:bg-cream/10"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
