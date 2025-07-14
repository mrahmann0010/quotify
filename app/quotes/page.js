import { fetchRandomQuotes } from "@/app/_lib/data-services";

export default async function Page() {
    const quote = await fetchRandomQuotes();
    console.log(quote);
    return(
        <h1>
            Thus is the quote page
        </h1>
    )
}