const mainApiUrl = "https://my-quotes-col.onrender.com/api/v1";

export async function fetchRandomQuotes() {
  const res = await fetch(`/api/quotes/randomquote`);
  if (!res.ok) throw new Error("Failed to get Quote!");

  const json = await res.json();
  const quote = json.data.quote;
  return quote;
}

// Get AuthorByID
export async function fetchAuthorByID(authorID) {
  // const res = await fetch('https://my-quotes-col.onrender.com/api/v1/authors/authorbyid/sunil');
  const res = await fetch(`/api/authors/authorbyid/${authorID}`);
  if (!res.ok) throw new Error("Failed to get Author by AuthorID");
  const json = await res.json();
  const author = await json.data.author;
  return author;
}

// Get All Authors
export async function fetchAllAuthors() {
  const res = await fetch(`/api/authors`);
  if (!res.ok) throw new Error("Failed to fetch Authors details");
  const json = await res.json();
  const authors = await json.data.authors;
  return authors;
}

// // Get All Quotes of an Author By AuthorID
// export async function fetchQuotesByAuthorID() {
//   const res = await fetch(`/api/authors`);
//   if (!res.ok) throw new Error("Failed to fetch Authors details");
//   const json = await res.json();
//   const authors = await json.data.authors;
//   return authors;
// }

// ------------------------ //
// This Section is for quotesByOther

// Fetch Quotes By Uploader Name
export async function fetchQuotesByUploaderName(uploaderName) {
  const endPoint = "/api/quotesbyother/uploader";
  if (!uploaderName) return [];

  const res = await fetch(`${endPoint}/${uploaderName}`);
  // console.log(res);

  if (!res.ok) {
    console.error(`Error fetching quotes by uploader ${uploaderName}`);
    return [];
  }

  const data = await res.json();
  // console.log(data);
  return data; //array of quotes
}

// Upload Quotes to DB

export async function uploadQuotesByUploaderName(
  quote,
  authorName,
  uploadedBy,
  tags = [],
  language,
  source = ""
) {
  const uploadEndPoint = "/api/quotesbyother";

  if (!quote || !uploadedBy || !language) {
    return { success: false, error: "Missing required fields" };
  }
  try {
    const res = await fetch(uploadEndPoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quote: quote.trim(),
        authorName: authorName.trim(),
        uploadedBy: uploadedBy.trim().toLowerCase(), // ✔️ keeping consistency with schema
        tags,
        language,
        source: source.trim(),
      }),
    });

    console.log("I am called");
    console.log(res);

    if (!res.ok) throw new Error("Failed to upload your Quote");
    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error(error.message);
    return { success: false, error: error.message };
  }
}

// Fetch Uploaders
export async function fetchUploaders() {
  const endPoint = "/api/quotesbyother/uploaders";
  try {
    const res = await fetch(endPoint, { cache: "no-store" });
    if (!res.ok) throw new Error("Uploaders can not be retrieved!");

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.log(error.message);
    return [];
  }
}

// Get All Quotes of an Author
export async function fetchQuotesByAuthor(authorID) {
  const res = await fetch(`/api/quotes/${authorID}`);

  if (!res.ok) {
    throw new Error("Failed to fetch quotes for this author");
  }

  const json = await res.json();
  return json.data.quotesByAuthor;
}

// For Reviews
export async function fetchAllReviews() {
  const res = await fetch(`/api/reviews`);
  if (!res.ok) throw new Error("Failed to fetch Reviews!");
  const json = await res.json();
  return json;
}

// Get Review by ID
export async function fetchReviewByID(reviewID) {
  if (!reviewID) throw new Error("Review ID is required");

  const res = await fetch(`/api/reviews/${reviewID}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch review with ID: ${reviewID}`);
  }

  const json = await res.json();
  return json;
}

// Get All Quotes Uploaded By Others
export async function fetchAllQuotesByUploaders() {
  const res = await fetch(`/api/quotesbyother/all`);

  if (!res.ok) {
    throw new Error("Failed to fetch quotes");
  }

  const json = await res.json();
  console.log(json.data.quotes);
  return json.data.quotes;
}
