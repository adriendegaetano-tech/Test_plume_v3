export const siteConfig = {
  name: "La Plume des Mers",
  tagline: "L'élégance normande, face à la mer",
  description:
    "La Plume des Mers, à Trouville-sur-Mer, propose une expérience raffinée entre tradition normande et art de vivre balnéaire, à deux pas des planches.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.laplumedesmers.fr",
  ogImage: "/images/og-cover.jpg",
  address: {
    street: "152 Boulevard Fernand Moureaux",
    postalCode: "14360",
    city: "Trouville-sur-Mer",
    region: "Normandie",
    country: "FR",
  },
  geo: {
    lat: 49.3665,
    lng: 0.0868,
  },
  phone: "+33 2 31 00 00 00",
  email: "contact@laplumedesmers.fr",
  hours: [
    { days: "Mardi – Samedi", hours: "10h00 – 19h00" },
    { days: "Dimanche", hours: "10h00 – 13h00" },
    { days: "Lundi", hours: "Fermé" },
  ],
  social: {
    instagram: "https://instagram.com/laplumedesmers",
    facebook: "https://facebook.com/laplumedesmers",
  },
  googlePlaceId: process.env.GOOGLE_PLACE_ID ?? "",
  mapsSearchUrl:
    "https://www.google.com/maps/dir/?api=1&destination=La+Plume+des+Mers+152+Boulevard+Fernand+Moureaux+14360+Trouville-sur-Mer",
};

export type SiteConfig = typeof siteConfig;
