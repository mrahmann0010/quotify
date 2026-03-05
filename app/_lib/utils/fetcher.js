export async function fetcher(endpoint, options = {}) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "/api";
  const res = await fetch(`${baseUrl}${endpoint}`, {
    next: { revalidate: 60 },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status} on ${endpoint}`);
  return res.json();
}

export async function fetcherNoCache(endpoint, options = {}) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "/api";
  const res = await fetch(`${baseUrl}${endpoint}`, {
    cache: "no-store",
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status} on ${endpoint}`);
  return res.json();
}
