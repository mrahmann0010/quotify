"use client";

import Link from "next/link";
import { Playfair_Display, Lora } from "next/font/google";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function QuotesHomePage() {
  const options = [
    {
      title: "Quotes by Authors ✍🏻",
      description:
        "Explore curated quotes from famous authors. Discover their wisdom and literary gems.",
      link: "/quotes/authors",
    },
    {
      title: "Quotes Uploaded by Users 🧑🏻‍💻",
      description:
        "Read and share quotes uploaded by our community. Connect with like-minded enthusiasts.",
      link: "/quotes/user-uploaded",
    },
    {
      title: "Random Quotes ⍘",
      description:
        "Get inspired instantly! Enjoy a selection of random quotes from our collection.",
      link: "/quotes/randomquote",
    },
    {
      title: "Upload Your Quotes 📝",
      description:
        "Share your favorite quotes with the community! Inspire others by adding your own collection of quotes.",
      link: "/upload",
    },
  ];

  return (
    <section className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center justify-center px-5 py-16">
      {/* Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center filter blur-sm"
        style={{ backgroundImage: "url('/imgs/8.jpg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40" />

      {/* Page Header */}
      <div className="text-center mb-12 max-w-3xl">
        <h1
          className={`${playfairDisplay.className} text-4xl md:text-5xl text-white font-bold mb-4`}
        >
          Explore Quotes
        </h1>
        <p
          className={`${lora.className} text-gray-200 text-lg md:text-xl leading-relaxed`}
        >
          Choose a section to immerse yourself in the world of quotes. Whether
          you want to read quotes from{" "}
          <span className="text-yellow-400 font-semibold">famous authors</span>,
          explore
          <span className="text-yellow-400 font-semibold">
            {" "}
            user-submitted quotes
          </span>
          , or get a
          <span className="text-yellow-400 font-semibold">
            {" "}
            random quote
          </span>{" "}
          for inspiration, we’ve got you covered.
        </p>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {options.map((option, idx) => (
          <Link key={idx} href={option.link}>
            <div className="relative p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:scale-105 transition-transform cursor-pointer h-full flex flex-col justify-between">
              <h2 className="text-white text-2xl font-bold mb-2">
                {option.title}
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">
                {option.description}
              </p>
              <span className="mt-4 text-yellow-400 font-semibold hover:underline">
                Go &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
