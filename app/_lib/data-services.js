export async function fetchRandomQuotes () {
    const res = await fetch('https://my-quotes-col.onrender.com/api/v1/quotes/randomquote');
    if (!res.ok) throw new Error('Failed to get Quote!');

    const json = await res.json();
    const quote = json.data.quote;
    return quote;
}

