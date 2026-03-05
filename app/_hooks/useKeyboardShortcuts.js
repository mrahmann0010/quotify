"use client";

import { useEffect } from "react";

export function useKeyboardShortcuts({
  onRandom,
  onLike,
  onSave,
  onSearch,
  onEsc,
}) {
  useEffect(() => {
    function handleKey(e) {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isEditing =
        tag === "input" || tag === "textarea" || tag === "select";

      if (e.key === "Escape") {
        onEsc?.();
        return;
      }

      if (isEditing) return;

      switch (e.key.toLowerCase()) {
        case "r":
          onRandom?.();
          break;
        case "l":
          onLike?.();
          break;
        case "s":
          onSave?.();
          break;
        case "/":
          e.preventDefault();
          onSearch?.();
          break;
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onRandom, onLike, onSave, onSearch, onEsc]);
}
