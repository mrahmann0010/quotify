"use client";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center px-5 text-center">
      <p className="text-6xl mb-4 select-none">📜</p>
      <h2
        className="text-text-primary text-2xl mb-3"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        The page seems to be torn…
      </h2>
      <p className="text-text-muted text-sm mb-6 max-w-md">
        {error?.message || "Something went wrong while loading this content."}
      </p>
      <button
        onClick={reset}
        className="px-6 py-2.5 border border-accent-gold/40 text-accent-gold rounded-full hover:bg-accent-gold/10 transition text-sm"
      >
        Try again
      </button>
    </div>
  );
}
