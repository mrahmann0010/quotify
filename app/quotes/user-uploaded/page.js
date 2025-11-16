"use client";

import { useEffect, useState } from "react";
import {
  fetchAllQuotesByUploaders,
  fetchUserQuotes,
} from "@/app/_lib/data-services"; // your API service
import { motion } from "framer-motion";

export default function UserUploadedQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadQuotes() {
      try {
        const data = await fetchAllQuotesByUploaders();
        // Shuffle quotes randomly
        const shuffled = data.sort(() => 0.5 - Math.random());
        setQuotes(shuffled);
      } catch (err) {
        console.error("Failed to load user quotes:", err);
      } finally {
        setLoading(false);
      }
    }

    loadQuotes();
  }, []);

  if (loading) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
        />
        <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />
        <p className="text-gray-200 text-lg">Loading quotes...</p>
      </section>
    );
  }

  const initialQuotes = quotes.slice(0, 6);
  const hasMore = quotes.length > 10;

  return (
    <section className="relative w-full min-h-screen px-5 py-16">
      {/* Fixed background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />

      {/* Page Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-white text-4xl font-extrabold mb-2">
          User Uploaded Quotes
        </h1>
        <p className="text-gray-200 text-lg">
          Read inspirational quotes shared by our community of users.
        </p>
      </div>

      {/* Quotes List */}
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        {initialQuotes.map((quote) => (
          <motion.div
            key={quote._id}
            className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-white text-lg font-light mb-2">{quote.quote}</p>
            <p className="text-gray-300 text-sm">
              — {quote.authorName}{" "}
              {quote.uploadedBy && (
                <span className="italic text-blue-200">
                  (uploaded by{" "}
                  {quote.uploadedBy.replace(/\b\w/g, (c) => c.toUpperCase())})
                </span>
              )}
            </p>
          </motion.div>
        ))}

        {hasMore && (
          <div className="text-center mt-8">
            <button
              className="px-6 py-3 rounded-lg bg-yellow-400/80 text-black font-semibold hover:bg-yellow-400/100 transition animate-pulse"
              onClick={() => {
                alert("Please log in to see all quotes!");
              }}
            >
              Login to see all quotes
            </button>
          </div>
        )}

        {quotes.length === 0 && (
          <p className="text-gray-300 text-center mt-12">
            No quotes uploaded yet.
          </p>
        )}
      </div>
    </section>
  );
}
