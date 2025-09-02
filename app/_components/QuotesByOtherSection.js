"use client"

import { useState, useEffect, useCallback } from "react";
import { fetchQuotesByUploaderName } from "../_lib/data-services"
import QuoteBody from "./QuoteBody";
import QuoteLoadingDis from "./QuoteLoadingDis";
import QuoteBodyForOthers from "./QuoteBodyForOthers";

export default function QuotesByOtherSection({uploaderName}) {
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentQuote, setCurrentQuote] = useState(null);

    // Function to pick a random quote
    const loadQuote = useCallback(()=> {
        if (!quotes || quotes.length === 0) return; // do nothing if quotes not loaded

        // const random = pickRandomQuote(quotes); Prev call - only one parameter was used
        const random = pickRandomQuote(quotes, currentQuote);
        console.log('From Random Quote: ', random);
        if(random) setCurrentQuote(random);
        
    }, [quotes]);


    // Fetch Quotes when uploader Name changes
    useEffect(()=>{
        if(!uploaderName) return;

        const loadQuotes = async () => {
            setLoading(true);
            try {
                const quotesData = await fetchQuotesByUploaderName(uploaderName);
                setQuotes(quotesData);
                // console.log(quotesData);

                // Pick a randomQuote automatically & Immediately
                // const random = pickRandomQuote(quotesData); -- Prev version
                const random = pickRandomQuote(quotesData, currentQuote);
                console.log('From immediate', random);
                if(random) setCurrentQuote(random);
                
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        loadQuotes();
    },[uploaderName]);

    if(loading || !currentQuote) {
        return (
            <>
                <QuoteLoadingDis />
            </>
        )
    }

    return (
        <>
            {/* <QuoteBody quoteForOther={currentQuote} loadQuote={loadQuote}/> */}

            {/* Prev Version of QuoteBody */}
            {/* <QuoteBody quote={currentQuote.quote} author={currentQuote.author} loadQuote={loadQuote}/> */}


            {/* This one has to be developed for new Interface */}
            <QuoteBodyForOthers currentQuote={currentQuote} loadQuote={loadQuote}/>
        </>
    )
}






function pickRandomQuote(quotesArray, excludeQuote = null) {
  if (!quotesArray || quotesArray.length === 0) return null;

  let randomQuote;
  do {
    const randomIndex = Math.floor(Math.random() * quotesArray.length);
    randomQuote = quotesArray[randomIndex];
  } while (quotesArray.length > 1 && randomQuote.quote === excludeQuote?.quote);

  return {
    ...randomQuote
  };
}


// Prev Version
// function pickRandomQuote (quotesArray) {
//     if(!quotesArray || quotesArray.length === 0) return null;
//     const randomIndex = Math.floor(Math.random() * quotesArray.length);
//     const randomQuote = quotesArray[randomIndex];

//     return {
//         quote:randomQuote.quote,
//         author:randomQuote.author,
//         uploadedBy: randomQuote.uploadedBy,
//     };
// }