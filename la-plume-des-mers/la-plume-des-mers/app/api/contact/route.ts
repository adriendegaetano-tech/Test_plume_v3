import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email(),
  message: z.string().min(10).max(5000),
  company: z.string().max(0).optional(), // honeypot anti-spam
});

// Limite de requêtes très simple en mémoire (à remplacer par une solution
// persistante — Upstash/Vercel KV — en production multi-instance).
const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return timestamps.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Trop de requêtes, merci de réessayer plus tard." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Formulaire invalide.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Honeypot rempli => probable bot, on répond succès sans rien envoyer.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, message } = parsed.data;

  try {
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (resendApiKey && toEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "La Plume des Mers <site@laplumedesmers.fr>",
          to: [toEmail],
          reply_to: email,
          subject: `Nouveau message de ${name} — La Plume des Mers`,
          text: `Nom : ${name}\nE-mail : ${email}\n\nMessage :\n${message}`,
        }),
      });

      if (!res.ok) {
        console.error("Échec de l'envoi via Resend", await res.text());
        return NextResponse.json(
          { error: "Échec de l'envoi du message." },
          { status: 502 }
        );
      }
    } else {
      // Pas de fournisseur d'e-mail configuré : on journalise pour le dev.
      console.info("[contact] Aucun RESEND_API_KEY configuré. Message reçu :", {
        name,
        email,
        message,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Erreur API contact :", error);
    return NextResponse.json(
      { error: "Erreur serveur, merci de réessayer." },
      { status: 500 }
    );
  }
}
