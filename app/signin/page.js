"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/_context/AuthContext";
import toast from "react-hot-toast";

export default function SignInPage() {
  const { signIn, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const toastId = toast.loading("Signing in…");
    const ok = await signIn(email, password);
    if (ok) {
      toast.success("Welcome back!", { id: toastId });
      router.push("/");
    } else {
      toast.error("Invalid credentials.", { id: toastId });
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-5 py-16">
      {/* Radial glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 55%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <p
            className="text-accent-gold text-3xl mb-1"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            ❧ বাংলাQuotes
          </p>
          <p className="text-text-muted text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-dm-mono)" }}>
            Sign in to continue
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-bg-surface border border-border">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="mt-1 w-full py-3 rounded-lg bg-accent-gold/20 border border-accent-gold/40 text-accent-gold hover:bg-accent-gold/30 transition text-sm font-medium disabled:opacity-50"
            >
              {isLoading ? "Signing in…" : "Sign In"}
            </button>
          </form>
          <p className="text-text-muted text-xs text-center mt-5" style={{ fontFamily: "var(--font-dm-mono)" }}>
            No account?{" "}
            <Link href="/signup" className="text-accent-gold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
