const mainApiUrl = 'https://my-quotes-col.onrender.com/api/v1';

export async function fetchRandomQuotes () {
    const res = await fetch(`/api/quotes/randomquote`)
    if (!res.ok) throw new Error('Failed to get Quote!');

    const json = await res.json();
    const quote = json.data.quote;
    return quote;
}


export async function fetchAuthorByID ( authorID ) {
    // const res = await fetch('https://my-quotes-col.onrender.com/api/v1/authors/authorbyid/sunil');
    const res = await fetch(`/api/authors/authorbyid/${authorID}`);
    if(!res.ok) throw new Error('Failed to get Author by AuthorID');
    const json = await res.json();
    const author = await json.data.author;
    return author;
}



// ------------------------ //
// This Section is for quotesByOther

// Fetch Quotes By Uploader Name
export async function fetchQuotesByUploaderName ( uploaderName ) {
    const endPoint = '/api/quotesbyother/uploader';
    if(!uploaderName) return [];

    const res = await fetch(`${endPoint}/${uploaderName}`);
    // console.log(res);

    if(!res.ok) {
        console.error(`Error fetching quotes by uploader ${uploaderName}`);
        return [];
    }

    const data = await res.json();
    // console.log(data);
    return data; //array of quotes
}



// Prev ------
// export async function fetchRandomQuotes () {
//     const res = await fetch(`${mainApiUrl}/quotes/randomquote`)
//     if (!res.ok) throw new Error('Failed to get Quote!');

//     const json = await res.json();
//     const quote = json.data.quote;
//     return quote;
// }


// export async function fetchAuthorByID ( authorID ) {
//     // const res = await fetch('https://my-quotes-col.onrender.com/api/v1/authors/authorbyid/sunil');
//     const res = await fetch(`${mainApiUrl}/authors/authorbyid/${authorID}`);
//     if(!res.ok) throw new Error('Failed to get Author by AuthorID');
//     const json = await res.json();
//     const author = await json.data.author;
//     return author;
// }