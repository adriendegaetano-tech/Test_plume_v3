import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${siteConfig.name}, ${siteConfig.address.city}.`,
};

export default function MentionsLegalesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-cream pb-24 pt-40 dark:bg-navy-900">
        <div className="container max-w-3xl">
          <h1 className="font-display text-4xl text-navy dark:text-cream">
            Mentions légales
          </h1>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-navy/75 dark:text-cream/75">
            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Éditeur du site
              </h2>
              <p className="mt-2">
                {siteConfig.name}
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
                <br />
                Téléphone : {siteConfig.phone}
                <br />
                E-mail : {siteConfig.email}
              </p>
              <p className="mt-2 text-navy/50 dark:text-cream/50">
                [À compléter : forme juridique, capital social, SIRET,
                numéro RCS, nom du directeur de la publication.]
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Hébergement
              </h2>
              <p className="mt-2 text-navy/50 dark:text-cream/50">
                [À compléter : nom, adresse et contact de l&apos;hébergeur —
                par exemple Vercel Inc., 340 S Lemon Ave #4133, Walnut,
                CA 91789, États-Unis.]
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Propriété intellectuelle
              </h2>
              <p className="mt-2">
                L&apos;ensemble des contenus présents sur ce site (textes,
                images, logos) est protégé par le droit de la propriété
                intellectuelle et demeure la propriété exclusive de{" "}
                {siteConfig.name}, sauf mention contraire.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Données personnelles
              </h2>
              <p className="mt-2">
                Pour toute information relative au traitement de vos
                données personnelles, veuillez consulter notre page{" "}
                <a href="/confidentialite" className="underline hover:text-brass">
                  Politique de confidentialité
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
