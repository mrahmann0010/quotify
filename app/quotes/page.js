import { fetchRandomQuotes } from "@/app/_lib/data-services";

export default async function Page() {
    const { quote, authorName } = await fetchRandomQuotes();
    console.log(quote, authorName);
    return(
        <section>
            <h1>{quote}</h1>
            <h2>{authorName}</h2>
        </section>
    );
}