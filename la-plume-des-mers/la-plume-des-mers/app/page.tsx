import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Presentation } from "@/components/sections/presentation";
import { Gallery } from "@/components/sections/gallery";
import { Reviews } from "@/components/sections/reviews";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { getGoogleReviews, fallbackPlacesData } from "@/lib/google-places";

export default async function HomePage() {
  const placesData = (await getGoogleReviews()) ?? fallbackPlacesData;

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Presentation />
        <Gallery />
        <Reviews data={placesData} />
        <Location />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
