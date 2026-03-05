"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getInitials } from "@/app/_lib/utils/formatters";

function getBadge(count) {
  if (count >= 20)
    return {
      label: "Gold",
      color: "text-accent-gold border-accent-gold bg-accent-gold/10",
    };
  if (count >= 10)
    return {
      label: "Silver",
      color: "text-text-secondary border-text-secondary bg-text-secondary/10",
    };
  return {
    label: "Bronze",
    color: "text-accent-rust border-accent-rust bg-accent-rust/10",
  };
}

export default function CommunityPage() {
  const [uploaders, setUploaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allQuotes, setAllQuotes] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const [uploadersRes, quotesRes] = await Promise.all([
          fetch("/api/quotesbyother/uploaders"),
          fetch("/api/quotesbyother/all"),
        ]);
        if (uploadersRes.ok) {
          const ud = await uploadersRes.json();
          const list = Array.isArray(ud?.data)
            ? ud.data
            : Array.isArray(ud)
              ? ud
              : [];
          setUploaders(list);
        }
        if (quotesRes.ok) {
          const qd = await quotesRes.json();
          setAllQuotes(Array.isArray(qd) ? qd : []);
        }
      } catch (err) {
        console.error("Failed to load community data:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Build leaderboard: count quotes per uploader
  const countByUploader = allQuotes.reduce((acc, q) => {
    const name = q.uploadedBy?.toLowerCase();
    if (name) acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {});

  const leaderboard = uploaders
    .map((u) => {
      const name = typeof u === "string" ? u : u.uploadedBy || u.name || u;
      return { name, count: countByUploader[name?.toLowerCase()] || 0 };
    })
    .sort((a, b) => b.count - a.count);

  // Topmost quote per uploader
  const topQuoteByUploader = allQuotes.reduce((acc, q) => {
    const name = q.uploadedBy?.toLowerCase();
    if (name && !acc[name]) acc[name] = q;
    return acc;
  }, {});

  // Newest contributor (last in leaderboard sorted by name)
  const newest = leaderboard[leaderboard.length - 1] ?? null;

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
            Community
          </p>
          <h1
            className="text-text-primary text-4xl md:text-5xl font-light mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Contributors
          </h1>
          <p className="text-text-secondary text-base max-w-md mx-auto leading-relaxed">
            The readers keeping the archive alive — ranked by their
            contributions.
          </p>
        </motion.div>

        {/* Newest contributor highlight */}
        {newest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-8 p-4 rounded-xl border border-accent-gold/20 bg-accent-gold/5 flex items-center gap-3"
          >
            <span className="text-accent-gold text-lg">✦</span>
            <div>
              <p
                className="text-text-muted text-xs font-mono-ui mb-0.5"
                style={{ fontFamily: "var(--font-dm-mono)" }}
              >
                Newest Contributor
              </p>
              <p className="text-text-primary text-sm capitalize">
                {newest.name}
              </p>
            </div>
          </motion.div>
        )}

        {/* Divider */}
        <div className="ink-divider mb-8">
          <span
            className="text-text-muted text-xs tracking-widest font-accent uppercase"
            style={{ fontFamily: "var(--font-playfair-sc)" }}
          >
            Leaderboard
          </span>
        </div>

        {/* Leaderboard */}
        <div className="flex flex-col gap-4">
          {leaderboard.map((contributor, i) => {
            const badge = getBadge(contributor.count);
            const topQ = topQuoteByUploader[contributor.name?.toLowerCase()];

            return (
              <motion.div
                key={contributor.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link href={`/quotesby/${contributor.name}`}>
                  <div className="p-5 rounded-xl bg-bg-surface border border-border quote-card-hover group">
                    <div className="flex items-start gap-4">
                      {/* Rank + Avatar */}
                      <div className="flex-shrink-0 flex flex-col items-center gap-1">
                        <span
                          className="text-text-muted text-xs font-mono-ui w-6 text-center"
                          style={{ fontFamily: "var(--font-dm-mono)" }}
                        >
                          #{i + 1}
                        </span>
                        <div
                          className="w-10 h-10 rounded-full bg-bg-primary border border-border flex items-center justify-center text-accent-gold text-sm font-display"
                          style={{ fontFamily: "var(--font-cormorant)" }}
                        >
                          {getInitials(contributor.name)}
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2
                            className="text-text-primary text-lg capitalize font-light group-hover:text-accent-gold transition-colors"
                            style={{ fontFamily: "var(--font-cormorant)" }}
                          >
                            {contributor.name}
                          </h2>
                          <span
                            className={`text-xs border px-2 py-0.5 rounded-full font-mono-ui ${badge.color}`}
                            style={{ fontFamily: "var(--font-dm-mono)" }}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <p
                          className="text-text-muted text-xs font-mono-ui mt-0.5"
                          style={{ fontFamily: "var(--font-dm-mono)" }}
                        >
                          {contributor.count} quote
                          {contributor.count !== 1 ? "s" : ""}
                        </p>
                        {topQ && (
                          <p className="text-text-secondary text-sm mt-2 line-clamp-1 italic">
                            &ldquo;{topQ.quote}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {leaderboard.length === 0 && (
            <p className="text-text-muted text-center py-12 text-sm">
              No contributors yet — be the first!
            </p>
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 px-6 py-3 border border-accent-gold/40 text-accent-gold rounded-full hover:bg-accent-gold/10 transition text-sm"
          >
            + Upload Your Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
