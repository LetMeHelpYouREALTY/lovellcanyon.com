export function getGbpProfileUrl(): string | null {
  const placeId = process.env.NEXT_PUBLIC_GBP_PLACE_ID?.trim();
  if (placeId) {
    return `https://www.google.com/maps/place/?q=place_id:${placeId}`;
  }
  return process.env.NEXT_PUBLIC_GBP_PROFILE_URL?.trim() || null;
}

export function getGbpReviewsUrl(): string | null {
  const placeId = process.env.NEXT_PUBLIC_GBP_PLACE_ID?.trim();
  if (placeId) {
    return `https://search.google.com/local/writereview?placeid=${placeId}`;
  }
  return process.env.NEXT_PUBLIC_GBP_REVIEWS_URL?.trim() || null;
}
