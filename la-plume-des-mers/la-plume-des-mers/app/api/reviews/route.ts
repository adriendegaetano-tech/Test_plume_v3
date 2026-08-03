import { NextResponse } from "next/server";
import { getGoogleReviews, fallbackPlacesData } from "@/lib/google-places";

export const revalidate = 3600;

export async function GET() {
  const data = (await getGoogleReviews()) ?? fallbackPlacesData;
  return NextResponse.json(data);
}
