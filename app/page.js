"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Footer from "./_components/General/Footer";
import { getQuoteOfTheDay } from "./_lib/utils/formatters";

async function fetchQuoteOfDay() {
  try {
    const res = await fetch("/api/quotes/randomquote", { cache: "no-store" });
    if (!res.ok) throw new Error();
    const json = await res.json();
    return json.data.quote;
  } catch {
    return null;
  }
}

export default function HomePage() {
  const [qod, setQod] = useState(null);
  const [authorName, setAuthorName] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      const q = await fetchQuoteOfDay();
      if (q) {
        setQod(q);
        // Fetch author name
        try {
          const res = await fetch(`/api/authors/authorbyid/${q.authorID}`);
          if (res.ok) {
            const json = await res.json();
            setAuthorName(
              json.data.author.nativeName || json.data.author.fullName,
            );
          }
        } catch {}
      }
    }
    load();
  }, []);

  async function handleShare() {
    const text = qod
      ? `"${qod.quote}" — ${authorName}`
      : "বাংলা সাহিত্যের অমর উক্তি";

    if (navigator.share) {
      await navigator.share({ title: "Quotify", text });
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {/* ── Hero Section ───────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-5 py-24 overflow-hidden vignette">
        {/* Radial background glow */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-text-muted text-xs tracking-[0.3em] uppercase font-mono-ui mb-8"
          style={{ fontFamily: "var(--font-dm-mono)" }}
        >
          Quote of the Day ·{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
          })}
        </motion.p>

        {/* Main Quote */}
        {qod ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="max-w-3xl text-center"
          >
            <p
              className="text-4xl md:text-5xl lg:text-6xl leading-snug text-text-primary mb-6 font-bengali"
              style={{ fontFamily: "var(--font-hind-siliguri)" }}
            >
              &ldquo;{qod.quote}&rdquo;
            </p>
            {authorName && (
              <p
                className="text-text-secondary text-lg tracking-wide"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                — {authorName}
              </p>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-3xl text-center"
          >
            <p
              className="text-5xl md:text-6xl text-text-primary leading-snug mb-6 font-bengali"
              style={{ fontFamily: "var(--font-hind-siliguri)" }}
            >
              &ldquo;বই হলো একমাত্র স্থান যেখানে সময় থেমে থাকে।&rdquo;
            </p>
            <p
              className="text-text-secondary text-lg"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              — রবীন্দ্রনাথ ঠাকুর
            </p>
          </motion.div>
        )}

        {/* Share Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={handleShare}
          className="mt-8 flex items-center gap-2 px-5 py-2.5 border border-accent-gold/30 text-accent-gold text-sm rounded-full hover:bg-accent-gold/10 transition-all font-mono-ui"
          style={{ fontFamily: "var(--font-dm-mono)" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
          </svg>
          {copied ? "Copied!" : "Share"}
        </motion.button>

        {/* Ornament bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-muted/30 text-2xl select-none"
        >
          ❧
        </motion.div>
      </section>

      {/* Ink Divider */}
      <div className="ink-divider mx-8 md:mx-auto md:max-w-3xl">
        <span
          className="text-text-muted text-xs tracking-widest font-accent uppercase"
          style={{ fontFamily: "var(--font-playfair-sc)" }}
        >
          Explore
        </span>
      </div>

      {/* ── Navigation Cards ───────────────────────── */}
      <section className="max-w-5xl mx-auto px-5 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Quotes by Authors",
              titleBn: "লেখকদের উক্তি",
              desc: "Timeless quotes from legendary Bengali literary figures.",
              href: "/quotes/authors",
              icon: "✍",
            },
            {
              title: "Community Quotes",
              titleBn: "পাঠকদের সংকলন",
              desc: "Quotes shared by fellow readers and enthusiasts.",
              href: "/quotes/user-uploaded",
              icon: "🗂",
            },
            {
              title: "Book Reviews",
              titleBn: "বইয়ের পর্যালোচনা",
              desc: "Thoughtful reviews of Bengali and world literature.",
              href: "/reviews",
              icon: "📖",
            },
            {
              title: "Random Quote",
              titleBn: "এলোমেলো উক্তি",
              desc: "Let fate choose — a surprise quote every click.",
              href: "/quotes/randomquote",
              icon: "⍘",
            },
          ].map((card, i) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <Link href={card.href}>
                <div className="relative h-full p-6 rounded-xl bg-bg-surface border border-border quote-card-hover group overflow-hidden">
                  <div className="text-2xl mb-3">{card.icon}</div>
                  <h2
                    className="text-text-primary text-lg font-light mb-1 group-hover:text-accent-gold transition-colors"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {card.title}
                  </h2>
                  <p
                    className="text-accent-gold/60 text-xs mb-3 font-bengali"
                    style={{ fontFamily: "var(--font-hind-siliguri)" }}
                  >
                    {card.titleBn}
                  </p>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {card.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-accent-gold text-xs font-mono-ui opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
