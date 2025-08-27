"use client"

import { useState, useEffect } from "react";

import { fetchQuotesByUploaderName } from "../_lib/data-services"

export default function QuotesByOtherSection({uploaderName}) {
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        if(!uploaderName) return;

        const loadQuotes = async () => {
            setLoading(true);
            try {
                const quotesData = await fetchQuotesByUploaderName(uploaderName);
                console.log(quotesData);
                setQuotes(quotesData);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        loadQuotes();
    },[uploaderName]);
    return (
        <div>

            {/* {quotes.map((item, index) =>(
                // <h1 className="text-4xl text-green-500 p-2" key={index}>{item.quote}</h1>
                // <h2 className="text-2xl text-yellow-600 p-2" key={index}>{item}</h2>
                // <h2 className="text-2xl text-red-600 p-2" key={index}></h2>
            ))} */}
            {/* <h1 className="text-4xl text-green-500 p-2">Quote</h1>
             */}
        </div>
    )
}
