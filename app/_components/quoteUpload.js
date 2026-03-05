"use client";

import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const QUOTE_MAX = 500;
const isBengali = (text) => /[ঀ-৿]/.test(text);

function FieldLabel({ children, htmlFor }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-text-secondary text-xs mb-1.5 tracking-wide"
      style={{ fontFamily: "var(--font-dm-mono)" }}
    >
      {children}
    </label>
  );
}

function Input({ id, value, onChange, placeholder, required, type = "text" }) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/50 transition text-sm"
    />
  );
}

export default function QuoteUpload() {
  const [hasMounted, setHasMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const [quote, setQuote] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [uploadedBy, setUploadedBy] = useState("");
  const [language, setLanguage] = useState("english");
  const [source, setSource] = useState("");
  const [errors, setErrors] = useState({});

  // Author autocomplete
  const [authors, setAuthors] = useState([]);
  const [authorSuggestions, setAuthorSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const authorRef = useRef(null);

  useEffect(() => {
    setHasMounted(true);
    fetch("/api/authors/allauthors")
      .then((r) => r.json())
      .then((d) => {
        const list = Array.isArray(d?.data) ? d.data : Array.isArray(d) ? d : [];
        setAuthors(list.map((a) => a.name || a.authorName || "").filter(Boolean));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    // auto-detect language from quote text
    if (quote && isBengali(quote)) setLanguage("bangla");
    else if (quote && !isBengali(quote)) setLanguage("english");
  }, [quote]);

  if (!hasMounted) return null;

  function validate() {
    const e = {};
    if (!quote.trim()) e.quote = "Quote is required.";
    else if (quote.length > QUOTE_MAX) e.quote = `Max ${QUOTE_MAX} characters.`;
    if (!uploadedBy.trim()) e.uploadedBy = "Your name is required.";
    return e;
  }

  function handleAuthorChange(val) {
    setAuthorName(val);
    if (val.length > 1) {
      const matches = authors.filter((a) =>
        a.toLowerCase().includes(val.toLowerCase())
      );
      setAuthorSuggestions(matches.slice(0, 5));
      setShowSuggestions(matches.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }

  function selectAuthor(name) {
    setAuthorName(name);
    setShowSuggestions(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    const toastId = toast.loading("Uploading your quote…");
    try {
      const res = await fetch("/api/quotesbyother/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quote, authorName, uploadedBy, language, source, tags: [] }),
      });
      if (res.ok) {
        toast.success("Quote uploaded successfully!", { id: toastId });
        setDone(true);
      } else {
        toast.error("Failed to upload. Please try again.", { id: toastId });
      }
    } catch {
      toast.error("Network error.", { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setQuote("");
    setAuthorName("");
    setUploadedBy("");
    setLanguage("english");
    setSource("");
    setErrors({});
    setDone(false);
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-10 rounded-2xl bg-bg-surface border border-border text-center"
      >
        <div className="text-4xl mb-4 text-accent-gold" style={{ fontFamily: "var(--font-cormorant)" }}>
          ✨
        </div>
        <h2
          className="text-text-primary text-2xl font-light mb-2"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Quote submitted!
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          Thank you for contributing to the archive.
        </p>
        <button
          onClick={reset}
          className="px-6 py-2.5 rounded-full border border-accent-gold/40 text-accent-gold hover:bg-accent-gold/10 transition text-sm"
        >
          Upload another
        </button>
      </motion.div>
    );
  }

  const quoteFont = isBengali(quote) ? "var(--font-hind-siliguri)" : "var(--font-eb-garamond)";

  return (
    <div className="flex flex-col gap-8">
      {/* Live preview card */}
      <AnimatePresence>
        {quote.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-6 rounded-xl bg-bg-surface border-l-4 border-accent-gold border border-border"
          >
            <p
              className="text-text-primary text-lg leading-relaxed mb-3"
              style={{ fontFamily: quoteFont }}
            >
              &ldquo;{quote}&rdquo;
            </p>
            <div className="flex items-center gap-2 text-text-muted text-xs" style={{ fontFamily: "var(--font-dm-mono)" }}>
              {authorName && <span>— {authorName}</span>}
              {source && <span>· {source}</span>}
              <span className="ml-auto capitalize px-2 py-0.5 rounded-full border border-border">{language}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-bg-surface border border-border flex flex-col gap-5">
        {/* Quote */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <FieldLabel htmlFor="quote">Quote *</FieldLabel>
            <span
              className={`text-xs ${quote.length > QUOTE_MAX ? "text-red-400" : "text-text-muted"}`}
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              {quote.length}/{QUOTE_MAX}
            </span>
          </div>
          <textarea
            id="quote"
            value={quote}
            rows={4}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Paste or type the quote here…"
            className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/50 transition text-sm resize-none"
            style={{ fontFamily: isBengali(quote) ? "var(--font-hind-siliguri)" : "inherit" }}
          />
          {errors.quote && <p className="text-red-400 text-xs mt-1">{errors.quote}</p>}
        </div>

        {/* Author with autocomplete */}
        <div className="relative" ref={authorRef}>
          <FieldLabel htmlFor="author">Author (optional)</FieldLabel>
          <Input
            id="author"
            value={authorName}
            onChange={(e) => handleAuthorChange(e.target.value)}
            placeholder="e.g., Rabindranath Tagore"
          />
          {showSuggestions && (
            <ul className="absolute z-20 w-full top-full mt-1 bg-bg-surface border border-border rounded-lg overflow-hidden shadow-lg">
              {authorSuggestions.map((a) => (
                <li
                  key={a}
                  onMouseDown={() => selectAuthor(a)}
                  className="px-4 py-2 text-sm text-text-secondary hover:bg-bg-primary hover:text-accent-gold cursor-pointer transition"
                >
                  {a}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Your name */}
        <div>
          <FieldLabel htmlFor="uploaderName">Your name *</FieldLabel>
          <Input
            id="uploaderName"
            value={uploadedBy}
            onChange={(e) => setUploadedBy(e.target.value)}
            placeholder="How you want to appear in the archive"
            required
          />
          {errors.uploadedBy && <p className="text-red-400 text-xs mt-1">{errors.uploadedBy}</p>}
        </div>

        {/* Language toggle chips */}
        <div>
          <FieldLabel>Language</FieldLabel>
          <div className="flex gap-2">
            {["english", "bangla"].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLanguage(l)}
                className={`px-4 py-1.5 rounded-full text-xs border transition capitalize ${
                  language === l
                    ? "bg-accent-gold/20 border-accent-gold text-accent-gold"
                    : "border-border text-text-muted hover:border-text-secondary"
                }`}
              >
                {l === "bangla" ? "Bengali" : "English"}
              </button>
            ))}
          </div>
        </div>

        {/* Source */}
        <div>
          <FieldLabel htmlFor="source">Source (optional)</FieldLabel>
          <Input
            id="source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="e.g., Gitanjali, Chapter 3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-1 w-full py-3 rounded-lg bg-accent-gold/20 border border-accent-gold/40 text-accent-gold hover:bg-accent-gold/30 transition text-sm font-medium disabled:opacity-50"
        >
          {loading ? "Uploading…" : "Upload Quote"}
        </button>
      </form>
    </div>
  );
}
