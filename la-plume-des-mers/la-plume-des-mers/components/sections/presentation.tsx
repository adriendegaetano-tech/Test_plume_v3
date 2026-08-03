"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Anchor, Feather, Waves } from "lucide-react";
import { WaveDivider } from "@/components/wave-divider";

const VALUES = [
  {
    icon: Feather,
    title: "Savoir-faire",
    text: "Un geste précis et transmis, où chaque détail compte autant que le résultat.",
  },
  {
    icon: Waves,
    title: "Authenticité",
    text: "Un ancrage sincère dans le terroir normand et l'esprit balnéaire de Trouville.",
  },
  {
    icon: Anchor,
    title: "Accueil",
    text: "Une attention personnalisée, pensée pour chaque visiteur, à chaque instant.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

export function Presentation() {
  return (
    <section id="presentation" className="relative bg-cream py-24 dark:bg-navy-800 md:py-32">
      <div className="container">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-premium-lg">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
                alt="Intérieur raffiné de La Plume des Mers à Trouville-sur-Mer"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 hidden w-48 rounded-xl border border-navy/10 bg-white/90 p-5 shadow-premium backdrop-blur-sm dark:bg-navy-700/90 sm:block">
              <p className="font-display text-3xl text-navy dark:text-cream">
                1952
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-brass">
                Racines normandes
              </p>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-xs font-medium uppercase tracking-widest2 text-brass"
            >
              Notre histoire
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="mt-4 font-display text-4xl leading-tight text-navy dark:text-cream md:text-5xl"
            >
              Une plume posée sur les rivages de la Côte Fleurie
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 text-base leading-relaxed text-navy/70 dark:text-cream/70"
            >
              Nichée au cœur de Trouville-sur-Mer, La Plume des Mers puise son
              inspiration dans la lumière changeante de la Manche et
              l&apos;élégance intemporelle des villas balnéaires normandes.
              Depuis nos débuts, nous cultivons un art de recevoir exigeant,
              fondé sur la qualité, la transparence et un profond respect du
              littoral qui nous entoure.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-4 text-base leading-relaxed text-navy/70 dark:text-cream/70"
            >
              Chaque visite est pensée comme une parenthèse raffinée, entre
              tradition locale et regard résolument contemporain.
            </motion.p>

            <motion.div
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-12 grid gap-8 sm:grid-cols-3"
            >
              {VALUES.map((value) => (
                <motion.div key={value.title} variants={fadeUp} transition={{ duration: 0.6 }}>
                  <value.icon className="h-6 w-6 text-brass" strokeWidth={1.5} />
                  <p className="mt-3 font-display text-lg text-navy dark:text-cream">
                    {value.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-navy/60 dark:text-cream/60">
                    {value.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      <WaveDivider className="mt-24" />
    </section>
  );
}
