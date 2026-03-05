import { fetcher } from "../utils/fetcher";

export async function getAllAuthors() {
  const json = await fetcher("/authors");
  return json.data.authors;
}

export async function getAuthorById(authorID) {
  const json = await fetcher(`/authors/authorbyid/${authorID}`);
  return json.data.author;
}
