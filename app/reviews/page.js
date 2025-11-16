"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchAllReviews } from "@/app/_lib/data-services";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      try {
        const data = await fetchAllReviews(); // fetch all reviews
        setReviews(data);
      } catch (err) {
        console.error("Failed to load reviews:", err);
      } finally {
        setLoading(false);
      }
    }

    loadReviews();
  }, []);

  if (loading) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
        />
        <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />
        <p className="text-gray-200 text-lg tracking-wide">
          Loading reviews...
        </p>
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

      {/* Header */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-white text-4xl font-extrabold tracking-tight mb-2">
          Book Reviews
        </h1>
        <p className="text-gray-200 text-lg">
          Explore what readers are saying about their favorite books.
        </p>
      </div>

      {/* Reviews List */}
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        {reviews.map((rev) => (
          <Link key={rev._id} href={`/reviews/${rev._id}`}>
            <div className="p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-md hover:scale-105 transition-transform cursor-pointer flex gap-4">
              {rev.bookImage && (
                <img
                  src={getImgurDirectURL(rev.bookImage)}
                  alt={rev.bookName}
                  className="w-20 h-28 object-cover rounded-lg shadow-sm"
                />
              )}
              <div className="flex flex-col justify-between">
                <h2 className="text-white text-xl font-semibold tracking-tight">
                  {rev.bookName}{" "}
                  <span className="text-blue-200 text-sm font-light">
                    by {rev.authorName}
                  </span>
                </h2>
                <p className="text-gray-300 text-sm mt-1 line-clamp-2">
                  {rev.review}
                </p>
                <p className="text-blue-200 text-sm mt-2">
                  ⭐ {rev.rating} • {rev.reviewerName}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {reviews.length === 0 && (
        <p className="text-gray-300 text-center mt-12 tracking-wide">
          No reviews available.
        </p>
      )}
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
