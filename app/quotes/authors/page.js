// "use client";
// import AuthorItem from "./AuthorItem";
// import { fetchAllAuthors } from "@/app/_lib/data-services";
// import { useState, useEffect } from "react";

// export default function QuotesByAuthors() {
//   const [authors, setAuthors] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function load() {
//       try {
//         const data = await fetchAllAuthors();
//         setAuthors(data);
//       } catch (err) {
//         console.error("Failed to load authors:", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     load();
//   }, []);

//   console.log(authors);

//   return (
//     <section className="relative min-h-screen px-4 py-10 md:px-10">
//       {/* Faded background image */}
//       <div
//         className="absolute inset-0 -z-10 opacity-10 bg-cover bg-center"
//         style={{
//           backgroundImage: `url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1950&q=60')`,
//         }}
//       />

//       <div className="mb-8 text-center">
//         <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
//           Featured Authors
//         </h1>
//         <p className="text-gray-600 mt-2">
//           Explore the minds behind the most inspiring quotes.
//         </p>
//       </div>

//       {/* Author List */}
//       <div className="flex flex-col gap-4 max-w-3xl mx-auto">
//         {authors.map((author) => (
//           <AuthorItem key={author._id} author={author} />
//         ))}
//       </div>
//     </section>
//   );
// }

// final verison
"use client";

import { useEffect, useState } from "react";
import { fetchAllAuthors } from "@/app/_lib/data-services";
import AuthorItem from "./AuthorItem";

export default function QuotesByAuthors() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAuthors() {
      try {
        const data = await fetchAllAuthors();
        setAuthors(data);
      } catch (err) {
        console.error("Failed to load authors:", err);
      } finally {
        setLoading(false);
      }
    }

    loadAuthors();
  }, []);

  if (loading) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
        />
        <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />
        <p className="text-gray-200 text-lg tracking-wide">
          Loading authors...
        </p>
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-screen px-5 py-16">
      {/* Fixed Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />

      {/* Page Header */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-white text-4xl font-extrabold tracking-tight mb-2">
          Featured Authors
        </h1>
        <p className="text-gray-200 text-lg">
          Explore the minds behind the most inspiring quotes.
        </p>
      </div>

      {/* Author List */}
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        {authors.map((author) => (
          <AuthorItem key={author._id} author={author} />
        ))}
      </div>
    </section>
  );
}
