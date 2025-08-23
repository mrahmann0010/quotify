import { fetchRandomQuotes } from "@/app/_lib/data-services";

export default async function Page() {
    const { quote, authorName } = await fetchRandomQuotes();
    console.log(quote, authorName);
    return(
        <section className="bg-[url('/imgs/p2.jpeg')] bg-cover bg-center h-screen">

            <div className="flex flex-col gap-2 items-center">
                <p className="text-2xl font-galada">{quote}</p>
                <p className="text-xl">{authorName}</p>
            </div>
            
        </section>
    );
}