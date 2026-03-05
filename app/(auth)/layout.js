// (auth) layout — centered card layout for sign-in / sign-up
export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-5">
      {/* Background glow */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
