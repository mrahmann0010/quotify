"use client";

import RefreshButton from "./RefreshButton";
import { motion } from "framer-motion";
import { PT_Serif } from "next/font/google";
import { Galada } from "next/font/google";
import { Source_Serif_4 } from "next/font/google";

const pt_serif = PT_Serif({
    subsets:["latin"],
    weight:["400", "700"],
    display:"swap",
});

const galada = Galada({
    subsets:["bengali"],
    weight:"400",
    display:"swap",
});

const source_serif_4 = Source_Serif_4({
    subsets:["latin"],
    weight:["300", "400", "500", "600"],
    display:"swap",
})

const QuoteBodyForOthers = ({currentQuote, loadQuote}) => {

    const { quote, authorName, uploadedBy, language, source } = currentQuote;
    const mainFontClass = language === "english" ? pt_serif.className : galada.className;
    const subFontClass = source_serif_4.className;

    return (
            <motion.div className="relative flex flex-col gap-2 items-center justify-center px-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                    <p>
                        <span className={`text-4xl text-white`}>&ldquo;</span>
                        <span className={`text-3xl text-white drop-shadow-lg ${mainFontClass}`}>{ quote }</span>
                        <span className={`text-4xl text-white`}>&rdquo;</span>
                    </p>
        
                    <p className={`text-xl text-white drop-shadow-md ${subFontClass}`}>{ authorName }</p>
        
                    <RefreshButton onClick={loadQuote}/>
            </motion.div>
    )
};

export default QuoteBodyForOthers;