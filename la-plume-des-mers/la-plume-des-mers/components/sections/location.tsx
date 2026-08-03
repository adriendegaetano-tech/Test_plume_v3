"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`
  )}&output=embed`;

  return (
    <section id="localisation" className="bg-cream py-24 dark:bg-navy-800 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest2 text-brass">
            Nous trouver
          </p>
          <h2 className="mt-4 font-display text-4xl text-navy dark:text-cream md:text-5xl">
            Sur le front de mer de Trouville
          </h2>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-2xl shadow-premium-lg lg:col-span-3"
          >
            <iframe
              title="Localisation de La Plume des Mers sur Google Maps"
              src={mapSrc}
              className="h-[420px] w-full grayscale-[15%] lg:h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col justify-center rounded-2xl border border-navy/10 bg-white/70 p-8 shadow-premium dark:border-cream/10 dark:bg-navy-700/50 lg:col-span-2"
          >
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brass" />
              <div>
                <p className="font-display text-lg text-navy dark:text-cream">
                  Adresse
                </p>
                <p className="mt-1 text-sm text-navy/70 dark:text-cream/70">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.postalCode}{" "}
                  {siteConfig.address.city}, {siteConfig.address.region}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brass" />
              <div className="w-full">
                <p className="font-display text-lg text-navy dark:text-cream">
                  Horaires
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-navy/70 dark:text-cream/70">
                  {siteConfig.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-4">
                      <span>{h.days}</span>
                      <span>{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button asChild size="lg" className="mt-8 w-full">
              <a
                href={siteConfig.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <Navigation className="h-4 w-4" />
                Obtenir l&apos;itinéraire
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
