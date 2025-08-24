import { Playfair_Display, Lora } from "next/font/google";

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

function page() {
    return (
        <section className="relative w-screen overflow-hidden bg-[url('/imgs/p4.jpeg')] bg-cover bg-center h-screen overflow-hidden" 
            style={{ height: '100dvh' }}
        >
            {/* For adding an Black overlay to create Readability of text */}
            <div className="absolute inset-0 bg-black/70"></div>
            
            <div className="w-full relative flex flex-col items-center gap-2 pt-6">
                <h1 className={`${playfairDisplay.className} text-4xl font-bold text-white`}>About</h1>
            </div>

            
  
            <div className="relative max-w-3xl mx-auto px-6 mt-6 text-center space-y-4">
                {/* What is this app */}
                <div>
                    <h2 className={`${lora.className} text-2xl font-semibold mb-2 text-amber-300`}>
                    What is this app?
                    </h2>
                    <p className="text-lg leading-relaxed text-gray-300">
                    I made this web app to showcase Bangla quotes from my favorite authors. It’s a passion project to bring a little wisdom, poetry, and inspiration into everyday life.
                    </p>
                </div>

                {/* How it works */}
                <div>
                    <h2 className={`${lora.className} text-2xl font-semibold mb-2 text-amber-300`}>
                    How does it work?
                    </h2>
                    <p className="text-lg leading-relaxed text-gray-300">
                    The app keeps Bangla quotes and authors in a backend database. On load or refresh, a random quote is shown with clean typography and smooth animations, letting users discover new quotes effortlessly.
                    </p>
                </div>

                {/* Why it matters */}
                <div>
                    <h2 className={`${lora.className} text-2xl font-semibold mb-2 text-amber-300`}>
                    Why this matters?
                    </h2>
                    <p className="text-lg leading-relaxed text-gray-300">
                    In a busy world, a single line can bring a sense of nostalgia, inspire gratitude, or spark creativity. This app is built to bring those reflective moments to life.
                    </p>
                </div>

                {/* Credit */}
                <div>
                    <h2 className={`${lora.className} text-2xl font-semibold mb-2 text-amber-300`}>
                    Motivation
                    </h2>
                    <p className="text-lg leading-relaxed text-gray-300">
                    👑 💍 💎
                    </p>
                </div>
            </div>


        </section>
    )
}

export default page;