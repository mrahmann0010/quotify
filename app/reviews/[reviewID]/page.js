"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  getImgurDirectURL,
  formatDate,
  getReadingTime,
} from "@/app/_lib/utils/formatters";

export default function ReviewPage() {
  const params = useParams();
  const { reviewID } = params;

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [readingMode, setReadingMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const articleRef = useRef(null);

  useEffect(() => {
    async function loadReview() {
      try {
        const res = await fetch(`/api/reviews/${reviewID}`);
        if (res.ok) {
          const data = await res.json();
          setReview(data);
        }
      } catch (err) {
        console.error("Failed to load review:", err);
      } finally {
        setLoading(false);
      }
    }
    loadReview();
  }, [reviewID]);

  useEffect(() => {
    function handleScroll() {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight;
      const scrolled = Math.max(0, -rect.top);
      const pct = Math.min(
        100,
        (scrolled / (total - window.innerHeight)) * 100,
      );
      setScrollProgress(pct);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return null;

  if (!review) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <p className="text-text-muted text-sm">Review not found.</p>
      </div>
    );
  }

  const readingTime = getReadingTime(review.review);

  return (
    <>
      {/* Reading progress bar */}
      <div
        className="reading-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <div
        ref={articleRef}
        className={`min-h-screen bg-bg-primary pb-24 transition-all duration-500 ${
          readingMode ? "reading-mode" : ""
        }`}
      >
        <div
          className={`mx-auto px-5 pt-24 transition-all duration-500 ${
            readingMode ? "max-w-2xl" : "max-w-3xl"
          }`}
        >
          {/* Controls bar */}
          <div
            className={`flex items-center justify-between mb-8 ${readingMode ? "hidden" : ""}`}
          >
            <Link
              href="/reviews"
              className="text-text-muted text-sm hover:text-accent-gold transition-colors flex items-center gap-1"
            >
              &larr; All Reviews
            </Link>
            <button
              onClick={() => setReadingMode((x) => !x)}
              className="text-xs font-mono-ui text-text-muted border border-border px-3 py-1.5 rounded-full hover:border-accent-gold/40 hover:text-accent-gold transition-all"
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              {readingMode ? "Exit Reading Mode" : "Reading Mode"}
            </button>
          </div>

          {readingMode && (
            <button
              onClick={() => setReadingMode(false)}
              className="fixed bottom-8 right-6 z-50 text-xs font-mono-ui bg-bg-surface border border-border text-text-secondary px-4 py-2.5 rounded-full hover:border-accent-gold/40 hover:text-accent-gold transition-all shadow-lg"
            >
              Exit Reading Mode
            </button>
          )}

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Book header */}
            <div className="flex flex-col md:flex-row gap-6 mb-10">
              {review.bookImage && (
                <img
                  src={getImgurDirectURL(review.bookImage)}
                  alt={review.bookName}
                  className="w-28 md:w-36 object-cover rounded-xl border border-border shadow-lg self-start"
                />
              )}
              <div className="flex-1">
                <h1
                  className="text-text-primary text-3xl md:text-4xl font-light mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {review.bookName}
                </h1>
                <p className="text-text-secondary text-lg mb-3">
                  by {review.authorName}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="text-accent-gold font-mono-ui text-sm"
                    style={{ fontFamily: "var(--font-dm-mono)" }}
                  >
                    {"★".repeat(Math.min(Math.round(review.rating), 5))}{" "}
                    {review.rating}/5
                  </span>
                  <span className="text-text-muted text-xs">·</span>
                  <span
                    className="text-text-muted text-xs font-mono-ui"
                    style={{ fontFamily: "var(--font-dm-mono)" }}
                  >
                    Reviewed by {review.reviewerName}
                  </span>
                  {review.reviewDate && (
                    <>
                      <span className="text-text-muted text-xs">·</span>
                      <span
                        className="text-text-muted text-xs font-mono-ui"
                        style={{ fontFamily: "var(--font-dm-mono)" }}
                      >
                        {formatDate(review.reviewDate)}
                      </span>
                    </>
                  )}
                  <span className="text-text-muted text-xs">·</span>
                  <span
                    className="text-text-muted text-xs font-mono-ui"
                    style={{ fontFamily: "var(--font-dm-mono)" }}
                  >
                    {readingTime} min read
                  </span>
                </div>
              </div>
            </div>

            {/* Gold divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent mb-10" />

            {/* Review body */}
            <div
              className={`text-text-secondary leading-[1.85] whitespace-pre-line transition-all duration-300 ${
                readingMode ? "text-xl text-text-primary" : "text-base"
              }`}
              style={{ fontFamily: "var(--font-eb-garamond)" }}
            >
              {review.review}
            </div>
          </motion.article>
        </div>
      </div>
    </>
  );
}
