import { Playfair_Display, Lora } from "next/font/google";
import QuoteUpload from "../_components/quoteUpload";

const playfairDisplay = Playfair_Display({
    subsets:["latin"],
    weight:["400", "500", "600", "700"],
    display:"swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});



export default function page() {
    return (
        <section className="relative w-screen overflow-hidden min-h-screen">

            {/* Background Div */}
            <div className="absolute inset-0 bg-cover bg-center filter blur-sm"
                style={{ backgroundImage: "url('/imgs/upload.webp')" }}
            ></div>

            {/* Optional dark overlay */}
            <div className="absolute inset-0 bg-black/20"></div>

            <div className="flex flex-col gap-2 mt-6">
                <h2 className={`${playfairDisplay.className} relative text-3xl text-white font-bold text-center`}>Upload Quotes</h2>
                <h3 className={`${lora.className} relative text-xl text-white font-bold text-center`}>You can upload your quote here!</h3>
            </div>
            
            <QuoteUpload />
        </section>
    )
};
