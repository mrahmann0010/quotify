import QuoteUpload from "@/app/_components/quoteUpload";

export const metadata = {
  title: "Upload a Quote — বাংলাQuotes",
  description: "Share a quote you love with the Bengali literary community.",
};

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-bg-primary pb-24">
      <div className="max-w-2xl mx-auto px-5 pt-28">
        <div className="mb-12 text-center">
          <p
            className="text-text-muted text-xs tracking-[0.3em] uppercase mb-3"
            style={{ fontFamily: "var(--font-dm-mono)" }}
          >
            Community
          </p>
          <h1
            className="text-text-primary text-5xl font-light mb-3"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Upload a Quote
          </h1>
          <p className="text-text-secondary text-base">
            Share a line that stayed with you.
          </p>
        </div>

        <QuoteUpload />
      </div>
    </div>
  );
}
