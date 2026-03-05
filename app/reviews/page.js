"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getImgurDirectURL, formatDate } from "@/app/_lib/utils/formatters";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews");
        if (res.ok) {
          const data = await res.json();
          setReviews(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Failed to load reviews:", err);
      } finally {
        setLoading(false);
      }
    }
    loadReviews();
  }, []);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      <div className="max-w-3xl mx-auto px-5 pt-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <p
            className="text-text-muted text-xs tracking-[0.3em] uppercase font-mono-ui mb-3"
            style={{ fontFamily: "var(--font-dm-mono)" }}
          >
            Reading List
          </p>
          <h1
            className="text-text-primary text-4xl md:text-5xl font-light mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Book Reviews
          </h1>
          <p className="text-text-secondary text-base max-w-md mx-auto leading-relaxed">
            Thoughtful readings and honest reflections on Bengali and world
            literature.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="ink-divider mb-10">
          <span
            className="text-text-muted text-xs tracking-widest font-accent uppercase"
            style={{ fontFamily: "var(--font-playfair-sc)" }}
          >
            {reviews.length} Reviews
          </span>
        </div>

        {/* Reviews list */}
        <div className="flex flex-col gap-5">
          {reviews.map((rev, i) => (
            <motion.div
              key={rev._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/reviews/${rev._id}`}>
                <div className="flex gap-5 p-5 rounded-xl bg-bg-surface border border-border quote-card-hover group">
                  {/* Book cover */}
                  {rev.bookImage ? (
                    <img
                      src={getImgurDirectURL(rev.bookImage)}
                      alt={rev.bookName}
                      className="w-16 h-24 object-cover rounded-lg border border-border flex-shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-24 bg-bg-primary rounded-lg border border-border flex items-center justify-center flex-shrink-0 text-text-muted text-2xl select-none">
                      📖
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h2
                        className="text-text-primary text-xl font-light group-hover:text-accent-gold transition-colors"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {rev.bookName}
                      </h2>
                      <p className="text-text-secondary text-sm mt-0.5">
                        by {rev.authorName}
                      </p>
                      <p className="text-text-muted text-sm mt-2 line-clamp-2 leading-relaxed">
                        {rev.review}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <span
                        className="text-accent-gold text-xs font-mono-ui"
                        style={{ fontFamily: "var(--font-dm-mono)" }}
                      >
                        {"★".repeat(Math.min(Math.round(rev.rating), 5))}{" "}
                        {rev.rating}
                      </span>
                      <span className="text-text-muted text-xs">·</span>
                      <span className="text-text-muted text-xs font-mono-ui">
                        {rev.reviewerName}
                      </span>
                      {rev.reviewDate && (
                        <>
                          <span className="text-text-muted text-xs">·</span>
                          <span className="text-text-muted text-xs font-mono-ui">
                            {formatDate(rev.reviewDate)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {reviews.length === 0 && (
          <p className="text-text-muted text-center py-16 text-sm">
            No reviews available yet.
          </p>
        )}
      </div>
    </div>
  );
}
