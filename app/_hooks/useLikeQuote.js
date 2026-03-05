"use client";

import { useState } from "react";

export function useLikeQuote(quoteId) {
  const [liked, setLiked] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return JSON.parse(localStorage.getItem("liked_quotes") || "[]").includes(
        quoteId,
      );
    } catch {
      return false;
    }
  });

  function toggleLike() {
    try {
      const likes = JSON.parse(localStorage.getItem("liked_quotes") || "[]");
      const updated = liked
        ? likes.filter((id) => id !== quoteId)
        : [...likes, quoteId];
      localStorage.setItem("liked_quotes", JSON.stringify(updated));
      setLiked(!liked);
    } catch {
      setLiked(!liked);
    }
  }

  return { liked, toggleLike };
}
