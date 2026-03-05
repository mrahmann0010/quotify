import "./globals.css";
import { Toaster } from "react-hot-toast";
import NavBar from "./_components/General/Nav";
import { AuthProvider } from "./_context/AuthContext";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Hind_Siliguri,
  DM_Mono,
  Playfair_Display_SC,
} from "next/font/google";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["400", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const playfairSC = Playfair_Display_SC({
  variable: "--font-playfair-sc",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Quotify — Bengali Literary Quote Collection",
    template: "%s — Quotify",
  },
  description:
    "Explore timeless Bengali quotes from legendary authors. Discover, save, and share the wisdom of Bengali literature.",
  openGraph: {
    title: "Quotify — Bengali Literary Quote Collection",
    description:
      "Explore timeless Bengali quotes from legendary authors. Discover, save, and share the wisdom of Bengali literature.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const fontVars = [
    cormorant.variable,
    ebGaramond.variable,
    hindSiliguri.variable,
    dmMono.variable,
    playfairSC.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVars}>
      <body className="antialiased bg-bg-primary text-text-primary font-body">
        <AuthProvider>
          <NavBar />
          {children}
        </AuthProvider>

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#231E18",
              color: "#EDE0C8",
              border: "1px solid #2E2820",
              fontFamily: "EB Garamond, serif",
            },
            success: {
              iconTheme: { primary: "#C9A84C", secondary: "#0F0D0A" },
            },
          }}
        />
      </body>
    </html>
  );
}
