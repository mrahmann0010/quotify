import QuotesByOtherSection from "@/app/_components/QuotesByOtherSection";
// For Loading Display
import QuoteLoadingDis from "@/app/_components/QuoteLoadingDis";
import QuoteBody from "@/app/_components/QuoteBody";

export default async function page({ params }) {

    // Retrieving Uploader Name from URL using params
    const { uploaderName } = await params;
    const safeUploaderName = uploaderName.toLowerCase();

    return (
        <section className="relative w-screen overflow-hidden bg-[url('/imgs/p2.jpeg')] bg-cover bg-center min-h-screen overflow-hidden flex items-center justify-center" 
            style={{ height: '100dvh' }}
        >
            {/* For adding an Black overlay to create Readability of text */}
            <div className="absolute inset-0 bg-black/50"></div>

            <QuotesByOtherSection uploaderName={safeUploaderName}/>
        </section>
    )
};