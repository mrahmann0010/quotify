"use client";

import Link from "next/link";
import { Playfair_Display, Lora } from "next/font/google";
import Footer from "./_components/General/Footer";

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

export default function HomePage() {
  return (
    <section className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center justify-center px-5 py-20">
      {/* Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center filter blur-sm"
        style={{ backgroundImage: "url('/imgs/8.jpg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40" />

      {/* Welcome Card */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-8 md:p-12 max-w-3xl text-center">
        <h1
          className={`${playfairDisplay.className} text-4xl md:text-5xl text-white font-bold mb-4`}
        >
          Welcome to My Quote Collection
        </h1>

        <p
          className={`${lora.className} text-gray-200 text-lg md:text-xl leading-relaxed`}
        >
          Dive into the timeless world of{" "}
          <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-transparent bg-clip-text font-semibold">
            Bengali famous quotes
          </span>{" "}
          and discover heartfelt{" "}
          <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-orange-500 text-transparent bg-clip-text font-semibold">
            book reviews
          </span>
          . Whether you want to read, share, or upload quotes, this platform
          celebrates the beauty of words and the joy of literature.
        </p>

        {/* Call-to-Actions */}
        <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
          <Link
            href="/quotes/authors"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-400 text-white font-semibold shadow-md hover:scale-105 transition-transform animate-gradient bg-[length:200%_200%] bg-[position:0%_50%] hover:bg-[position:100%_50%]"
          >
            Explore Bengali Quotes
          </Link>
          <Link
            href="/reviews"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold shadow-md hover:scale-105 transition-transform animate-gradient bg-[length:200%_200%] bg-[position:0%_50%] hover:bg-[position:100%_50%]"
          >
            Explore Book Reviews
          </Link>
        </div>
      </div>
      <Footer />
    </section>
  );
}

// "use client";

// import { motion } from "framer-motion";

// export default function Home() {
//   return (
//     <div
//       className="w-screen h-screen flex flex-col items-center justify-center bg-cover bg-center"
//       style={{ backgroundImage: "url('/imgs/p3.jpeg')" }}
//     >
//       <h1
//         className="text-4xl md:text-6xl font-bold text-white text-center cursor-pointer bg-black/30 px-4 py-2 rounded"
//         onClick={() => (window.location.href = "/quotes")}
//       >
//         Explore Quotes
//         <motion.span
//           animate={{ opacity: [0, 1, 0] }}
//           transition={{ repeat: Infinity, duration: 1 }}
//         >
//           .
//         </motion.span>
//         <motion.span
//           animate={{ opacity: [0, 1, 0] }}
//           transition={{ repeat: Infinity, duration: 1, delay: 0.3 }}
//         >
//           .
//         </motion.span>
//         <motion.span
//           animate={{ opacity: [0, 1, 0] }}
//           transition={{ repeat: Infinity, duration: 1, delay: 0.6 }}
//         >
//           .
//         </motion.span>
//       </h1>
//     </div>
//   );
// }

// Second version
// "use client";

// import Link from "next/link";
// import { Playfair_Display, Lora } from "next/font/google";

// const playfairDisplay = Playfair_Display({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   display: "swap",
// });

// const lora = Lora({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   display: "swap",
// });

// export default function HomePage() {
//   return (
//     <section className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center justify-center px-5 py-10">
//       {/* Background */}
//       <div
//         className="fixed inset-0 -z-10 bg-cover bg-center filter blur-sm"
//         style={{ backgroundImage: "url('/imgs/8.jpg')" }} // use your background
//       />
//       <div className="fixed inset-0 -z-10 bg-black/40" />

//       {/* Welcome Card */}
//       <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-8 md:p-12 max-w-3xl text-center">
//         <h1
//           className={`${playfairDisplay.className} text-4xl md:text-5xl text-white font-bold mb-4`}
//         >
//           Welcome to My Quote Collection
//         </h1>
//         <p
//           className={`${lora.className} text-gray-200 text-lg md:text-xl leading-relaxed`}
//         >
//           Discover inspiring quotes, explore the lives of authors, and immerse
//           yourself in the world of literature. Whether you want to read, share,
//           or upload quotes, this is your place to celebrate the art of words.
//         </p>

//         {/* Call-to-Actions */}
//         <div className="mt-8 flex justify-center gap-4">
//           <Link
//             href="/quotes"
//             className="px-6 py-3 rounded-lg bg-blue-500/70 text-white font-semibold hover:bg-blue-500/90 transition"
//           >
//             Explore Quotes
//           </Link>
//           <Link
//             href="/quotes/authors"
//             className="px-6 py-3 rounded-lg bg-white/20 text-white font-semibold hover:bg-white/30 transition"
//           >
//             Explore Reviews
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
