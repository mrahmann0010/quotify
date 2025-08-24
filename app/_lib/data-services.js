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