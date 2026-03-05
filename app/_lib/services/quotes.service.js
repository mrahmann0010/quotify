import { fetcher, fetcherNoCache } from "../utils/fetcher";

export async function getRandomQuote() {
  const json = await fetcherNoCache("/quotes/randomquote");
  return json.data.quote;
}

export async function getQuotesByAuthor(authorID) {
  const json = await fetcher(`/quotes/${authorID}`);
  return json.data.quotesByAuthor;
}

export async function getAllQuotesByUploaders() {
  const json = await fetcher("/quotesbyother/all");
  return json;
}

export async function getQuotesByUploaderName(uploaderName) {
  if (!uploaderName) return [];
  const json = await fetcher(`/quotesbyother/uploader/${uploaderName}`);
  return json;
}
