"use client";

import { motion } from "framer-motion";

const QuoteLoadingDis = () => {
  return (
    <div className="relative w-full h-full flex justify-center items-center px-8 text-center">
      <p className="text-white text-2xl font-medium flex gap-1">
        উক্তির খোঁজ চলছে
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
      </p>
    </div>
  )
};

export default QuoteLoadingDis;