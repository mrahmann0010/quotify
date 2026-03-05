"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    const toastId = toast.loading("Creating account…");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });
      if (res.ok) {
        toast.success("Account created! Please sign in.", { id: toastId });
        router.push("/signin");
      } else {
        const d = await res.json().catch(() => ({}));
        toast.error(d.message || "Registration failed.", { id: toastId });
      }
    } catch {
      toast.error("Network error.", { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-5 py-16">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 55%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <p
            className="text-accent-gold text-3xl mb-1"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            ❧ বাংলাQuotes
          </p>
          <p className="text-text-muted text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-dm-mono)" }}>
            Join the community
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-bg-surface border border-border">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-text-secondary text-xs mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-dm-mono)" }}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/50 transition text-sm"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-text-secondary text-xs mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-dm-mono)" }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/50 transition text-sm"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-text-secondary text-xs mb-1.5 tracking-wide" style={{ fontFamily: "var(--font-dm-mono)" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/50 transition text-sm"
                placeholder="Min 8 characters"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full py-3 rounded-lg bg-accent-gold/20 border border-accent-gold/40 text-accent-gold hover:bg-accent-gold/30 transition text-sm font-medium disabled:opacity-50"
            >
              {loading ? "Creating…" : "Create Account"}
            </button>
          </form>
          <p className="text-text-muted text-xs text-center mt-5" style={{ fontFamily: "var(--font-dm-mono)" }}>
            Have an account?{" "}
            <Link href="/signin" className="text-accent-gold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
