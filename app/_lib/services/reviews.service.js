import { fetcher } from "../utils/fetcher";

export async function getAllReviews() {
  const json = await fetcher("/reviews");
  return json;
}

export async function getReviewById(reviewID) {
  if (!reviewID) throw new Error("Review ID is required");
  const json = await fetcher(`/reviews/${reviewID}`);
  return json;
}
