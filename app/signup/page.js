"use client";

import { useState } from "react";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      // TODO: Add your API call here
      console.log({ fullName, email, password });
      alert("Sign Up successful (mock)!");
    } catch (err) {
      console.error(err);
      alert("Sign Up failed!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center px-5 py-10">
      {/* Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />

      {/* Form Card */}
      <div className="relative w-full max-w-md p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl">
        <h1 className="text-3xl text-white font-extrabold mb-2 text-center">
          Sign Up
        </h1>
        <p className="text-gray-300 text-center mb-6">
          Create a new account to get started.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-200 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <p className="text-gray-300 text-sm text-center mt-4">
          Already have an account?{" "}
          <a href="/signin" className="text-blue-300 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </section>
  );
}
