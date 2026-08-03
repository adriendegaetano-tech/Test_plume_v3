import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Politique de confidentialité de ${siteConfig.name}.`,
};

export default function ConfidentialitePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-cream pb-24 pt-40 dark:bg-navy-900">
        <div className="container max-w-3xl">
          <h1 className="font-display text-4xl text-navy dark:text-cream">
            Politique de confidentialité
          </h1>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-navy/75 dark:text-cream/75">
            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Données collectées
              </h2>
              <p className="mt-2">
                Le formulaire de contact de ce site collecte votre nom,
                votre adresse e-mail et le contenu de votre message, dans
                le seul but de répondre à votre demande.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Finalité et conservation
              </h2>
              <p className="mt-2">
                Ces données sont utilisées exclusivement pour traiter
                votre demande et ne sont ni cédées ni revendues à des
                tiers. Elles sont conservées pendant la durée nécessaire
                au traitement de votre demande.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-navy dark:text-cream">
                Vos droits
              </h2>
              <p className="mt-2">
                Conformément au Règlement Général sur la Protection des
                Données (RGPD), vous disposez d&apos;un droit d&apos;accès,
                de rectification et de suppression de vos données. Pour
                exercer ce droit, contactez-nous à l&apos;adresse{" "}
                <a href={`mailto:${siteConfig.email}`} className="underline hover:text-brass">
                  {siteConfig.email}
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
