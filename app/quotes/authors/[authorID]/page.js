// "use client";
// import { use, useEffect, useState } from "react";
// import { fetchQuotesByAuthor } from "@/app/_lib/data-services";

// export default function AuthorQuotesPage({ params }) {
//   const { authorID } = use(params);

//   const [quotes, setQuotes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function load() {
//       try {
//         const quotesArray = await fetchQuotesByAuthor(authorID);
//         setQuotes(quotesArray);
//       } catch (err) {
//         console.error("Error loading quotes:", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     load();
//   }, [authorID]);

//   if (loading) {
//     return (
//       <section className="relative w-full min-h-screen flex items-center justify-center">
//         {/* Fixed Background */}
//         <div
//           className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
//           style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
//         />
//         <div className="fixed inset-0 -z-10 bg-black/50"></div>

//         <p className="text-gray-200 text-lg">Loading quotes...</p>
//       </section>
//     );
//   }

//   return (
//     <section className="relative w-full min-h-screen px-5 py-10">
//       {/* Fixed Background */}
//       <div
//         className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
//       />
//       <div className="fixed inset-0 -z-10 bg-black/50"></div>

//       {/* Author Title Banner */}
//       <div className="text-center mb-10">
//         <h1 className="text-white text-4xl font-bold tracking-tight">
//           Quotes by {authorID}
//         </h1>
//         <p className="text-gray-300 mt-2 text-sm tracking-wide">
//           Thought-provoking lines from this author
//         </p>
//       </div>

//       {/* Quotes List */}
//       <div className="max-w-3xl mx-auto flex flex-col gap-5">
//         {quotes.map((quote) => (
//           <div
//             key={quote._id}
//             className="p-5 rounded-xl bg-white/20 backdrop-blur-md border border-white/10 shadow-md"
//           >
//             <p className="text-lg leading-relaxed text-white">{quote.quote}</p>
//           </div>
//         ))}

//         {quotes.length === 0 && (
//           <p className="text-center text-gray-300 mt-10">
//             No quotes available for this author.
//           </p>
//         )}
//       </div>
//     </section>
//   );
// }

// "use client";

// import { useEffect, useState, use } from "react";
// import { fetchQuotesByAuthor, fetchAuthorByID } from "@/app/_lib/data-services";

// export default function AuthorQuotesPage({ params }) {
//   const { authorID } = use(params);

//   const [quotes, setQuotes] = useState([]);
//   const [author, setAuthor] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     async function loadData() {
//       try {
//         const [quotesArray, authorData] = await Promise.all([
//           fetchQuotesByAuthor(authorID),
//           fetchAuthorByID(authorID),
//         ]);

//         setQuotes(quotesArray);
//         setAuthor(authorData);
//       } catch (err) {
//         console.error("Error loading data:", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadData();
//   }, [authorID]);

//   if (loading) {
//     return (
//       <section className="relative w-full min-h-screen flex items-center justify-center">
//         <div
//           className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
//           style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
//         />
//         <div className="fixed inset-0 -z-10 bg-black/50 backdrop-blur-sm" />
//         <p className="text-gray-200 text-lg tracking-wide">
//           Loading author & quotes...
//         </p>
//       </section>
//     );
//   }

//   if (!author) {
//     return (
//       <section className="relative w-full min-h-screen flex items-center justify-center text-gray-200">
//         Author not found.
//       </section>
//     );
//   }

//   // Short bio snippet (first 150 characters)
//   const shortBio = author.bio
//     ? author.bio.split("\n")[0].slice(0, 150) + "..."
//     : "";

//   return (
//     <section className="relative w-full min-h-screen px-5 py-10">
//       {/* Fixed Background */}
//       <div
//         className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
//       />
//       <div className="fixed inset-0 -z-10 bg-black/50 backdrop-blur-sm" />

//       {/* Author Info Section */}
//       <div className="text-center mb-10 max-w-2xl mx-auto">
//         <h1 className="text-white text-4xl font-bold tracking-tight mb-2">
//           {author.fullName}
//         </h1>
//         {author.nativeName && (
//           <p className="text-blue-200 text-lg mb-3">{author.nativeName}</p>
//         )}
//         <p
//           className="text-gray-200 text-sm leading-relaxed cursor-pointer hover:text-white transition"
//           onClick={() => setShowModal(true)}
//         >
//           {shortBio}{" "}
//           <span className="underline underline-offset-4 text-blue-200 hover:text-blue-100">
//             Read more
//           </span>
//         </p>
//       </div>

//       {/* Quotes List */}
//       <div className="max-w-3xl mx-auto flex flex-col gap-5 pb-10">
//         {quotes.map((quote) => (
//           <div
//             key={quote._id}
//             className="p-5 rounded-xl bg-white/20 backdrop-blur-md border border-white/10 shadow-lg"
//           >
//             <p className="text-white leading-relaxed text-lg font-light tracking-wide">
//               {quote.quote}
//             </p>
//           </div>
//         ))}

//         {quotes.length === 0 && (
//           <p className="text-gray-300 text-center mt-12 tracking-wide">
//             No quotes available for this author.
//           </p>
//         )}
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center px-4
//                      bg-black/60 backdrop-blur-sm animate-fadeIn"
//         >
//           <div
//             className="bg-white/10 border border-white/20 backdrop-blur-xl
//                        rounded-2xl p-6 max-w-xl w-full text-left shadow-xl
//                        animate-scaleIn"
//           >
//             <h2 className="text-2xl font-semibold text-white mb-3 tracking-tight">
//               About {author.fullName}
//             </h2>

//             <p className="text-gray-300 leading-relaxed text-sm whitespace-pre-line">
//               {author.bio}
//             </p>

//             <div className="mt-4 text-gray-300 text-sm">
//               <p>
//                 <span className="font-semibold">Born:</span>{" "}
//                 {new Date(author.dateBirth).toLocaleDateString()} in{" "}
//                 {author.birthPlace}
//               </p>
//               {author.dateDeath && (
//                 <p>
//                   <span className="font-semibold">Died:</span>{" "}
//                   {new Date(author.dateDeath).toLocaleDateString()}
//                 </p>
//               )}
//               {author.notableWorks?.length > 0 && (
//                 <p>
//                   <span className="font-semibold">Notable Works:</span>{" "}
//                   {author.notableWorks.join(", ")}
//                 </p>
//               )}
//             </div>

//             <button
//               className="mt-6 px-4 py-2 text-sm rounded-lg
//                          bg-white/20 hover:bg-white/30 border border-white/20
//                          text-white transition"
//               onClick={() => setShowModal(false)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }

"use client";

import { useEffect, useState, use } from "react";
import { fetchQuotesByAuthor, fetchAuthorByID } from "@/app/_lib/data-services";

export default function AuthorQuotesPage({ params }) {
  const { authorID } = use(params);

  const [quotes, setQuotes] = useState([]);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [quotesArray, authorData] = await Promise.all([
          fetchQuotesByAuthor(authorID),
          fetchAuthorByID(authorID),
        ]);

        setQuotes(quotesArray);
        setAuthor(authorData);
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [authorID]);

  if (loading) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
        />
        <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />
        <p className="text-gray-200 text-lg tracking-wide">
          Loading author & quotes...
        </p>
      </section>
    );
  }

  if (!author) {
    return (
      <section className="relative w-full min-h-screen flex items-center justify-center text-gray-200">
        Author not found.
      </section>
    );
  }

  // Short bio snippet (first 120 characters)
  const shortBio = author.bio
    ? author.bio.split("\n")[0].slice(0, 120) + "..."
    : "";

  return (
    <section className="relative w-full min-h-screen px-5 py-16">
      {/* Fixed Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/imgs/p2.jpeg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm" />

      {/* Author Info Section */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-white text-4xl font-extrabold tracking-tight mb-2">
          {author.fullName}
        </h1>
        {author.nativeName && (
          <p className="text-blue-200 text-lg mb-3">{author.nativeName}</p>
        )}
        <p
          className="text-gray-200 text-sm leading-relaxed cursor-pointer hover:text-white transition"
          onClick={() => setShowModal(true)}
        >
          {shortBio}{" "}
          <span className="underline underline-offset-4 text-blue-200 hover:text-blue-100">
            Read more
          </span>
        </p>
      </div>

      {/* Quotes List */}
      <div className="max-w-3xl mx-auto flex flex-col gap-5 pb-10">
        {quotes.map((quote) => (
          <div
            key={quote._id}
            className="p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-md"
          >
            <p className="text-white leading-relaxed text-lg font-light tracking-wide">
              {`"${quote.quote}"`}
            </p>
          </div>
        ))}

        {quotes.length === 0 && (
          <p className="text-gray-300 text-center mt-12 tracking-wide">
            No quotes available for this author.
          </p>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl p-6 max-w-xl w-full text-left shadow-xl animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold text-white mb-3 tracking-tight">
              About {author.fullName}
            </h2>

            {/* Only description + notable works */}
            <p className="text-gray-300 leading-relaxed text-sm whitespace-pre-line mb-4">
              {author.bio}
            </p>
            {author.notableWorks?.length > 0 && (
              <p className="text-gray-300 text-sm">
                <span className="font-semibold">Notable Works:</span>{" "}
                {author.notableWorks.join(", ")}
              </p>
            )}

            <button
              className="mt-6 px-4 py-2 text-sm rounded-lg bg-white/20 hover:bg-white/30 border border-white/20 text-white transition"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out forwards;
        }
        .animate-scaleIn {
          animation: scaleIn 0.25s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
