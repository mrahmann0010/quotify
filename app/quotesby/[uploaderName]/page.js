// import { fetchQuotesByUploaderName } from "@/app/_lib/data-services";

import QuotesByOtherSection from "@/app/_components/QuotesByOtherSection";

export default async function page({ params }) {

    // Retrieving Uploader Name from URL using params
    const uploaderName = params.uploaderName.toLowerCase();

    return (
        <section>
            <QuotesByOtherSection uploaderName={uploaderName}/>
        </section>
    )
}
