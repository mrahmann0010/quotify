// import { Playfair_Display, Lora } from "next/font/google";
// import QuoteUpload from "../_components/quoteUpload";

// const playfairDisplay = Playfair_Display({
//     subsets:["latin"],
//     weight:["400", "500", "600", "700"],
//     display:"swap",
// });

// const lora = Lora({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   display: "swap",
// });

// export default function page() {
//     return (
//         <section className="relative w-screen overflow-hidden min-h-screen">

//             {/* Background Div */}
//             <div className="absolute inset-0 bg-cover bg-center filter blur-xs"
//                 style={{ backgroundImage: "url('/imgs/8.jpg')" }}
//             ></div>

//             {/* Optional dark overlay */}
//             <div className="absolute inset-0 bg-black/35"></div>

//             <div className="flex flex-col gap-2 mt-6 px-5">
//                 <h2 className={`${playfairDisplay.className} relative text-3xl text-white font-bold text-center`}>Upload Quotes</h2>
//                 <h3 className={`${lora.className} relative text-xl text-white font-medium text-center`}>Upload your favourite quotes here!</h3>
//             </div>

//             <QuoteUpload />
//         </section>
//     )
// };

import { Playfair_Display, Lora } from "next/font/google";
import QuoteUpload from "../_components/quoteUpload";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function page() {
  return (
    <section className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center px-5 py-16">
      {/* Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center filter blur-sm"
        style={{ backgroundImage: "url('/imgs/8.jpg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/40" />

      {/* Header */}
      <div className="text-center max-w-2xl mb-10">
        <h2
          className={`${playfairDisplay.className} text-4xl md:text-5xl text-white font-bold tracking-tight mb-3`}
        >
          Upload Quotes
        </h2>
        <h3
          className={`${lora.className} text-lg md:text-xl text-gray-200 font-medium`}
        >
          Share your favorite quotes with the community!
        </h3>
      </div>

      {/* Upload Card */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6 md:p-10">
        <QuoteUpload />
      </div>
    </section>
  );
}
