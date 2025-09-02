"use client";
import { useEffect, useState } from "react";
import { uploadQuotesByUploaderName } from "../_lib/data-services";
import toast from "react-hot-toast";

export default function QuoteUpload() {

    // For avoiding hydration mismatch
    const [hasMounted, setHasMounted] = useState(false);

    const [loading, setLoading] = useState(false);
    const [quote, setQuote] = useState("");
    const [authorName, setAuthorName] = useState("");
    const [uploadedBy, setUploadedBy] = useState("");
    const [tags, setTags] = useState([]);
    const [language, setLanguage] = useState("english"); //default value
    const [source, setSource] = useState("");
    // const [responseMessage, setResponseMessage] = useState("");

    useEffect(()=>{
        setHasMounted(true);
    },[]);

    if(!hasMounted) {
        return null;
    }

    const quoteUploader = async (event) => {
        event.preventDefault();

        if(!quote.trim() || !uploadedBy.trim() || !language.trim()) {
            toast.error("❌ Please fill in all required fields!");
            // setResponseMessage("❌ Please fill in all required fields!");
            return;
        } // ⭐️ basic client side validation

        // setResponseMessage("Uploading...");
        
        const toastId = toast.loading("📤 Uploading your quote...");
        
        setLoading(true);

        const result = await uploadQuotesByUploaderName(quote, authorName, uploadedBy, tags, language, source);

        if(result.success) {
            // setResponseMessage("✅ Quote has been successfully uploaded");
            toast.success("Quote uploaded successfully", {id: toastId});

            // setTimeout(() => {
            //     setResponseMessage("");
            // }, 3000);

            // Reset form
            setQuote("");
            setAuthorName("");
            setUploadedBy("");
            setLanguage("english");
            setSource("");
            setTags([]);
        } else {
            // setResponseMessage("❌ Failed to Upload the quote");
            toast.error("❌ Failed to upload the quote", { id:toastId});
        }
        setLoading(false);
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
                <label htmlFor="author" className="block font-medium mb-1 text-white">Author (Optional)</label>
                <input
                    type="text"
                    id="author"
                    value={authorName}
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

            {/* For Language and Source */}

            <div className="py-2">
                <label htmlFor="language" className="block font-medium mb-1 text-white">Language</label>
                <select
                    type="text"
                    id="language"
                    value={language}
                    required
                    className="w-full p-2 border rounded-lg text-white
                    placeholder-gray-400
                    focus:outline-none focus:border-green-500 focus:ring-0.5 focus:ring-green-500"
                    onChange={(e)=>setLanguage(e.target.value)}
                >
                    <option value="english">English</option>
                    <option value="bangla">Bangla</option>
                </select>
            </div>

            <div className="py-2">
                <label htmlFor="source" className="block font-medium mb-1 text-white">Source (Optional)</label>
                <input
                    type="text"
                    id="source"
                    value={source}
                    placeholder="e.g., Book name, speech, etc."
                    className="w-full p-2 border rounded-lg text-white
                     placeholder-gray-400
                    focus:outline-none focus:border-green-500 focus:ring-0.5 focus:ring-green-500"
                    onChange={(e) => setSource(e.target.value)}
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