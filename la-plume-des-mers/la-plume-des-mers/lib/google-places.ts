import type { PlacesData, GoogleReview } from "@/types";

/**
 * Récupère la note moyenne, le nombre d'avis et les avis récents depuis
 * l'API Google Places (Place Details).
 *
 * Nécessite les variables d'environnement :
 *  - GOOGLE_PLACES_API_KEY
 *  - GOOGLE_PLACE_ID
 *
 * Documentation : https://developers.google.com/maps/documentation/places/web-service/details
 */
export async function getGoogleReviews(): Promise<PlacesData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return null;
  }

  try {
    const params = new URLSearchParams({
      place_id: placeId,
      fields: "rating,user_ratings_total,reviews,url",
      language: "fr",
      key: apiKey,
    });

    const res = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?${params.toString()}`,
      { next: { revalidate: 3600 } } // revalidation toutes les heures
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (data.status !== "OK" || !data.result) return null;

    const reviews: GoogleReview[] = (data.result.reviews ?? []).map(
      (r: any) => ({
        authorName: r.author_name,
        authorPhotoUrl: r.profile_photo_url,
        rating: r.rating,
        relativeTime: r.relative_time_description,
        text: r.text,
      })
    );

    return {
      rating: data.result.rating ?? 0,
      totalReviews: data.result.user_ratings_total ?? 0,
      reviews,
      url: data.result.url,
    };
  } catch (error) {
    console.error("Erreur Google Places API:", error);
    return null;
  }
}

/** Avis de démonstration affichés tant que l'API Google Places n'est pas configurée. */
export const fallbackPlacesData: PlacesData = {
  rating: 4.9,
  totalReviews: 187,
  url: "https://maps.google.com",
  reviews: [
    {
      authorName: "Camille D.",
      rating: 5,
      relativeTime: "il y a 2 semaines",
      text: "Un accueil chaleureux et un savoir-faire remarquable. On sent immédiatement le soin apporté aux moindres détails. Une adresse à ne pas manquer à Trouville.",
    },
    {
      authorName: "Julien M.",
      rating: 5,
      relativeTime: "il y a 1 mois",
      text: "Cadre magnifique, à deux pas des planches. Le service est irréprochable et la qualité au rendez-vous. Je recommande vivement.",
    },
    {
      authorName: "Sophie L.",
      rating: 5,
      relativeTime: "il y a 1 mois",
      text: "Une véritable pépite normande. L'équipe est attentionnée et passionnée, on ressort avec le sourire à chaque visite.",
    },
    {
      authorName: "Antoine R.",
      rating: 4,
      relativeTime: "il y a 2 mois",
      text: "Très belle expérience, élégante et authentique. Un lieu qui mérite sa réputation sur la côte fleurie.",
    },
  ],
};
