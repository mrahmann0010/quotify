"use client";
import { useState } from "react";

export default function QuoteUpload() {

    const [loading, setLoading] = useState(false);
    const [quote, setQuote] = useState("");
    const [authorName, setAuthorName] = useState("");
    const [uploadedBy, setUploadedBy] = useState("");
    const [tags, setTags] = useState([]);
    const [responseMessage, setResponseMessage] = useState("");

    const uploadEndPoint = '/api/quotesbyother';

    const quoteUploader = async (event) => {
        event.preventDefault();

        if(!quote.trim() || !authorName.trim() || !uploadedBy.trim()) {
            setResponseMessage("❌ Please fill in all required fields!");
            return;
        } // ⭐️ basic client side validation

        setLoading(true);
        setResponseMessage("Uploading...");

        try {
            const res = await fetch( uploadEndPoint, {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({
                    quote: quote.trim(),
                    authorName: authorName.trim(),
                    uploadedBy: uploadedBy.trim().toLowerCase(), // ✔️ keeping consistency with schema
                    tags,
                }),
            });
        
            if(!res.ok) throw new Error('Failed to upload your Quote');
            const data = await res.json();
            setResponseMessage('Quote has been uploaded successfully!');
            console.log(responseMessage);

            // Reset Form
            setQuote("");
            setAuthorName("");
            setUploadedBy("");
            setTags([]);
        
        } catch (error) {
            console.log(error.message);
            setResponseMessage('❌ Failed to Upload');
        } finally {
            setLoading(false);
            setResponseMessage("");
        }
    }

    return (
        <form className="relative px-8 py-2" onSubmit={quoteUploader}>
            <div className="py-2">
                <label htmlFor="quote" className="block font-medium mb-1 text-white">Quote</label>
                <textarea 
                    id="quote" 
                    value={quote} 
                    rows={4}
                    required
                    className="w-full p-2 border rounded-lg text-white
                    placeholder-gray-400
                    focus:outline-none focus:border-green-500 focus:ring-0.5 focus:ring-green-500"
                    onChange={(e)=>setQuote(e.target.value)}
                />
            </div>

            <div className="py-2">
                <label htmlFor="author" className="block font-medium mb-1 text-white">Author</label>
                <input
                    type="text"
                    id="author"
                    value={authorName}
                    required
                    className="w-full p-2 border rounded-lg text-white
                    placeholder-gray-400
                    focus:outline-none focus:border-green-500 focus:ring-0.5 focus:ring-green-500"
                    onChange={(e)=>setAuthorName(e.target.value)}
                />
            </div>

            <div className="py-2">
                <label htmlFor="uploaderName" className="block font-medium mb-1 text-white">Uploaded By</label>
                <input
                    type="text"
                    id="uploaderName"
                    value={uploadedBy}
                    required
                    className="w-full p-2 border rounded-lg text-white
                    placeholder-gray-400
                    focus:outline-none focus:border-green-500 focus:ring-0.5 focus:ring-green-500"
                    onChange={(e)=>setUploadedBy(e.target.value)}
                />
            </div>

            <div className="py-1 flex justify-center">
                <button
                    type="submit"
                    className="bg-green-600 text-white px-5 py-2.5 rounded-xl my-4"
                >
                    Upload Quote
                </button>
            </div>
        </form>
    )
};