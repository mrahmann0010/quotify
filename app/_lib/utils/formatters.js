export function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatBengaliName(name) {
  if (!name) return "";
  return name.trim();
}

export function getInitials(name) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function truncate(str, length = 120) {
  if (!str) return "";
  return str.length > length ? str.slice(0, length) + "…" : str;
}

export function getReadingTime(text) {
  if (!text) return 1;
  const wordCount = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function getImgurDirectURL(url) {
  if (!url) return "";
  if (url.includes("imgur.com") && !url.includes("i.imgur.com")) {
    const id = url.split("/").pop();
    return `https://i.imgur.com/${id}.jpg`;
  }
  return url;
}

export function getQuoteOfTheDay(quotes) {
  if (!quotes || quotes.length === 0) return null;
  const dayIndex = Math.floor(Date.now() / 86400000);
  return quotes[dayIndex % quotes.length];
}
