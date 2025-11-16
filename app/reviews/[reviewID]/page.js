"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchReviewByID } from "@/app/_lib/data-services";

export default function ReviewPage() {
  const params = useParams();
  const { reviewID } = params;

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReview() {
      try {
        const data = await fetchReviewByID(reviewID);
        setReview(data);
      } catch (err) {
        console.error("Failed to load review:", err);
      } finally {
        setLoading(false);
      }
    }

    loadReview();
  }, [reviewID]);

  if (loading) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
        />
        <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />
        <p className="text-gray-200 text-lg tracking-wide">Loading review...</p>
      </section>
    );
  }

  if (!review) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center text-gray-200">
        Review not found.
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-screen px-5 py-16">
      {/* Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />

      <div className="max-w-3xl mx-auto p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-md">
        {review.bookImage && (
          <img
            src={getImgurDirectURL(review.bookImage)}
            alt={review.bookName}
            className="w-32 h-44 object-cover rounded-lg shadow-sm mb-5 mx-auto"
          />
        )}
        <h1 className="text-white text-3xl font-bold tracking-tight">
          {review.bookName}
        </h1>
        <h2 className="text-blue-200 text-lg font-light mb-3">
          by {review.authorName}
        </h2>
        <p className="text-gray-300 leading-relaxed whitespace-pre-line mb-4">
          {review.review}
        </p>
        <p className="text-blue-200 text-sm font-medium">
          Reviewer: {review.reviewerName} • ⭐ {review.rating}
        </p>
        <p className="text-gray-400 text-xs mt-2">
          Posted on: {new Date(review.reviewDate).toLocaleDateString()}
        </p>
      </div>
    </section>
  );
}

function getImgurDirectURL(url) {
  if (!url) return "";
  // Check if it's an imgur page link
  if (url.includes("imgur.com") && !url.includes("i.imgur.com")) {
    const id = url.split("/").pop(); // last segment
    return `https://i.imgur.com/${id}.jpg`; // assume jpg
  }
  return url; // already direct
}
