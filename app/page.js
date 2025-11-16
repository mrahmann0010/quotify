"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/imgs/p3.jpeg')" }}
    >
      <h1
        className="text-4xl md:text-6xl font-bold text-white text-center cursor-pointer bg-black/30 px-4 py-2 rounded"
        onClick={() => (window.location.href = "/quotes")}
      >
        Explore Quotes
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          .
        </motion.span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1, delay: 0.3 }}
        >
          .
        </motion.span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1, delay: 0.6 }}
        >
          .
        </motion.span>
      </h1>
    </div>
  );
}

{
  /* <h1
        className="text-4xl md:text-6xl font-bold text-white text-center cursor-pointer"
        onClick={() => window.location.href="/quotes"}
      ></h1> */
}

// <h1
//   className="text-4xl md:text-6xl font-bold text-white text-center cursor-pointer"
//   onClick={() => window.location.href="/quotes"}
// >
//   Explore Quotes
//   <motion.span
//     animate={{ opacity: [0, 1, 0] }}
//     transition={{ repeat: Infinity, duration: 1 }}
//   >
//     .
//   </motion.span>
//   <motion.span
//     animate={{ opacity: [0, 1, 0] }}
//     transition={{ repeat: Infinity, duration: 1, delay: 0.3 }}
//   >
//     .
//   </motion.span>
//   <motion.span
//     animate={{ opacity: [0, 1, 0] }}
//     transition={{ repeat: Infinity, duration: 1, delay: 0.6 }}
//   >
//     .
//   </motion.span>
// </h1>
