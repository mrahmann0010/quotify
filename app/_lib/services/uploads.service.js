const UPLOAD_ENDPOINT = "/api/quotesbyother";

export async function uploadQuote({
  quote,
  authorName,
  uploadedBy,
  tags = [],
  language,
  source = "",
}) {
  if (!quote || !uploadedBy || !language) {
    return { success: false, error: "Missing required fields" };
  }
  try {
    const res = await fetch(UPLOAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quote: quote.trim(),
        authorName: authorName.trim(),
        uploadedBy: uploadedBy.trim().toLowerCase(),
        tags,
        language,
        source: source.trim(),
      }),
    });
    if (!res.ok) throw new Error("Failed to upload your quote");
    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function getUploaders() {
  try {
    const res = await fetch("/api/quotesbyother/uploaders", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Uploaders cannot be retrieved");
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error(error.message);
    return [];
  }
}
