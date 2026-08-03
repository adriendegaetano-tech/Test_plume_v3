export interface GoogleReview {
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTime: string;
  text: string;
}

export interface PlacesData {
  rating: number;
  totalReviews: number;
  reviews: GoogleReview[];
  url?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  span?: "tall" | "wide" | "normal";
}
