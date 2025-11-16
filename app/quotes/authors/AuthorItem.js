// "use client";

// import Link from "next/link";

// export default function AuthorItem({ author }) {
//   return (
//     <Link href={`/quotes/authors/${author.authorID}`}>
//       <div
//         className="relative flex items-center justify-between
//                  p-4 rounded-xl bg-white bg-opacity-70 backdrop-blur-sm
//                  border-l-4 border-l-blue-500 shadow-sm cursor-pointer
//                  transition-all hover:shadow-md hover:bg-opacity-90"
//       >
//         <div className="flex flex-col">
//           <h2 className="text-lg font-semibold">{author.nativeName}</h2>
//           <p className="text-sm text-gray-600">{author.quotes} quotes</p>
//         </div>

//         <div className="flex-shrink-0">
//           <img
//             src={author.photograph}
//             alt={author.fullName}
//             className="w-14 h-14 object-cover rounded-lg shadow-sm"
//           />
//         </div>
//       </div>
//     </Link>
//   );
// }

// FInal Version
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchQuotesByAuthor } from "@/app/_lib/data-services";

export default function AuthorItem({ author }) {
  const [quoteCount, setQuoteCount] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    async function loadQuoteCount() {
      try {
        const quotes = await fetchQuotesByAuthor(author.authorID);
        setQuoteCount(quotes.length);
      } catch (err) {
        console.error(
          "Failed to fetch quotes for author:",
          author.fullName,
          err
        );
      }
    }

    loadQuoteCount();
  }, [author.authorID]);

  return (
    <Link href={`/quotes/authors/${author.authorID}`}>
      <div className="p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-md hover:scale-105 transition-transform cursor-pointer">
        <h2 className="text-white text-xl font-semibold tracking-tight">
          {author.fullName} {author.nativeName && `(${author.nativeName})`}
        </h2>
        <p className="text-gray-300 text-sm mt-1">
          {author.bio
            ? author.bio.slice(0, 100) + "..."
            : "No description available."}
        </p>
        <p className="text-blue-200 text-sm mt-2">
          {quoteCount !== null ? `${quoteCount} quotes` : "Loading quotes..."}
        </p>
      </div>
    </Link>
  );
}
