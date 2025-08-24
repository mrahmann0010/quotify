"use client";

import { Galada } from "next/font/google";
import { motion } from "framer-motion";

import { useState, useEffect } from "react";
import { fetchRandomQuotes, fetchAuthorByID } from "../_lib/data-services";
import RefreshButton from "./RefreshButton";

const galada = Galada({
    subsets:["bengali"],
    weight:"400",
    display:"swap",
});

export const revalidate = 0;

export default function QuotesSection () {
    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadQuote = async () => {
        setLoading(true);

        try {
            const { quote, authorID } = await fetchRandomQuotes();
            console.log(quote, authorID);
            const { nativeName }  = await fetchAuthorByID(authorID);
            setQuote(quote);
            setAuthor(nativeName);
            
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(()=> {
        loadQuote();
    },[]);

    if (loading) {
        return (
            <>
                <QuoteLoadingDis />
            </>
        );
    }

    return (
        <>
            <QuoteBody quote={quote} author={author} loadQuote={loadQuote}/>
        </>
    )
}


const QuoteBody = ({quote, author, loadQuote}) => {
    return(
        <motion.div className="relative flex flex-col gap-2 items-center justify-center px-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
                <p>
                    <span className={`${galada.className} text-4xl text-white`}>&ldquo; </span>
                    <span className={`${galada.className} text-3xl text-white font-galada drop-shadow-lg`}>{ quote }</span>
                    <span className={`${galada.className} text-4xl text-white`}> &rdquo;</span>
                </p>

                <p className="text-xl text-white drop-shadow-md">{ author }</p>

                <RefreshButton onClick={loadQuote}/>
        </motion.div>
    );
};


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



// Prev Version
// const QuoteLoadingDis = () => {
//     return (
//         <motion.div className="relative w-full h-full flex justify-center items-center px-8 text-center"
//         animate={{ y: [0, -15, 0] }}
//       transition={{ repeat: Infinity, duration: 2 }}
//         >
//             <p className="text-white text-2xl font-medium">উক্তির খোঁজ চলছে...</p>
//         </motion.div>
//     )
// }