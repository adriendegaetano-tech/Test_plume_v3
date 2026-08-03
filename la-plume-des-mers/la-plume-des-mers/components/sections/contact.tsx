"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const contactSchema = z.object({
  name: z.string().min(2, "Merci d'indiquer votre nom complet."),
  email: z.string().email("Adresse e-mail invalide."),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères."),
  // Champ anti-spam invisible (honeypot)
  company: z.string().max(0).optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-sand-100 py-24 dark:bg-navy-900 md:py-32">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-medium uppercase tracking-widest2 text-brass">
              Contact
            </p>
            <h2 className="mt-4 font-display text-4xl text-navy dark:text-cream md:text-5xl">
              Une question, une envie particulière ?
            </h2>
            <p className="mt-5 max-w-md text-navy/70 dark:text-cream/70">
              Notre équipe vous répond avec plaisir. Écrivez-nous et nous
              reviendrons vers vous dans les meilleurs délais.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5 rounded-2xl border border-navy/10 bg-white/80 p-8 shadow-premium backdrop-blur-sm dark:border-cream/10 dark:bg-navy-800/60"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Nom complet</Label>
              <Input id="name" placeholder="Votre nom" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="vous@exemple.fr"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Votre message..."
                {...register("message")}
              />
              {errors.message && (
                <p className="text-xs text-red-600">{errors.message.message}</p>
              )}
            </div>

            {/* Honeypot anti-spam, masqué visuellement */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
              {...register("company")}
            />

            <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Envoyer le message
                </>
              )}
            </Button>

            {status === "success" && (
              <p className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Votre message a bien été envoyé, merci !
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-600">
                Une erreur est survenue. Merci de réessayer ou de nous appeler directement.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
