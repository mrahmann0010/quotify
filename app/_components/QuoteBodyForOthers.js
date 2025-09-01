"use client";

import RefreshButton from "./RefreshButton";
import { motion } from "framer-motion";

const QuoteBodyForOthers = ({currentQuote, loadQuote}) => {

    const { quote, authorName, uploadedBy, language, source } = currentQuote;
    
    return (
            <motion.div className="relative flex flex-col gap-2 items-center justify-center px-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                    <p>
                        <span className={`text-4xl text-white`}>&ldquo;</span>
                        <span className={`text-3xl text-white font-galada drop-shadow-lg`}>{ quote }</span>
                        <span className={`text-4xl text-white`}>&rdquo;</span>
                    </p>
        
                    <p className="text-xl text-white drop-shadow-md">{ authorName }</p>
        
                    <RefreshButton onClick={loadQuote}/>
            </motion.div>
    )
};

export default QuoteBodyForOthers;