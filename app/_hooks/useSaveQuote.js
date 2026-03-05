"use client";

import { useState } from "react";

export function useSaveQuote(quoteId) {
  const [saved, setSaved] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return JSON.parse(localStorage.getItem("saved_quotes") || "[]").includes(
        quoteId,
      );
    } catch {
      return false;
    }
  });

  function toggleSave() {
    try {
      const saves = JSON.parse(localStorage.getItem("saved_quotes") || "[]");
      const updated = saved
        ? saves.filter((id) => id !== quoteId)
        : [...saves, quoteId];
      localStorage.setItem("saved_quotes", JSON.stringify(updated));
      setSaved(!saved);
    } catch {
      setSaved(!saved);
    }
  }

  return { saved, toggleSave };
}
