// Author similarity config — group by era/genre
// Expand as the API matures
const authorSimilarity = {
  tagore: ["nazrul", "jibanananda", "sunil"],
  nazrul: ["tagore", "jibanananda"],
  jibanananda: ["tagore", "sudhindranath", "bishnu"],
  sunil: ["shakti", "joy", "shankha"],
  shakti: ["sunil", "joy", "utpal"],
  joy: ["sunil", "shakti", "shankha"],
  sarat: ["bankimchandra", "rabindranath"],
  bankimchandra: ["sarat", "rabindranath"],
  rabindranath: ["tagore"],
  humayun: ["imdadul", "anisul"],
  imdadul: ["humayun", "anisul"],
  anisul: ["humayun", "imdadul"],
};

export function getSimilarAuthors(authorID, limit = 3) {
  const similar = authorSimilarity[authorID?.toLowerCase()] || [];
  return similar.slice(0, limit);
}

export default authorSimilarity;
