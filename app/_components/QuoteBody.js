"use client";


import { Galada } from "next/font/google";
import RefreshButton from "./RefreshButton";
import { motion } from "framer-motion";

const galada = Galada({
    subsets:["bengali"],
    weight:"400",
    display:"swap",
});

// Adding some props to this function, that is necessary for QuotebyOther Section.
// Newly added prop -> quoteBodyForOther


const QuoteBody = ({quote, author, loadQuote, quoteForOther}) => {
    return(
        <motion.div className="relative flex flex-col gap-2 items-center justify-center px-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
                <p>
                    <span className={`${galada.className} text-4xl text-white`}>&ldquo;</span>
                    <span className={`${galada.className} text-3xl text-white font-galada drop-shadow-lg`}>{ quote }</span>
                    <span className={`${galada.className} text-4xl text-white`}>&rdquo;</span>
                </p>

                <p className="text-xl text-white drop-shadow-md">{ author }</p>

                <RefreshButton onClick={loadQuote}/>
        </motion.div>
    );
};

export default QuoteBody;