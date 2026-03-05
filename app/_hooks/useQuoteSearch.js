"use client";

import { useState } from "react";
import { useEffect } from "react";

export function useQuoteSearch(quotes) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(quotes);

  useEffect(() => {
    setFiltered(quotes);
  }, [quotes]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!query.trim()) {
        setFiltered(quotes);
        return;
      }
      const q = query.toLowerCase();
      setFiltered(
        quotes.filter(
          (quote) =>
            (quote.quote && quote.quote.toLowerCase().includes(q)) ||
            (quote.authorName && quote.authorName.toLowerCase().includes(q)) ||
            (quote.uploadedBy && quote.uploadedBy.toLowerCase().includes(q)),
        ),
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [query, quotes]);

  return { query, setQuery, filtered };
}
