// (content) layout — editorial column for quotes and reviews
export default function ContentLayout({ children }) {
  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="max-w-5xl mx-auto px-4 pt-20 pb-16">{children}</div>
    </div>
  );
}
