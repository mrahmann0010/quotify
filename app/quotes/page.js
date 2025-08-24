import QuotesSection from "../_components/QuotesSection";

// Always getting fresh data
export const revalidate = 0;

export default async function Page() {

    return(
        <section className="relative w-screen overflow-hidden bg-[url('/imgs/p2.jpeg')] bg-cover bg-center h-screen overflow-hidden flex items-center" 
        style={{ height: '100dvh' }}>

        {/* For adding an Black overlay to create Readability of text */}
        <div className="absolute inset-0 bg-black/50"></div>

        
        <QuotesSection /> 
    
        </section>
    );
}






// {/* For adding an Black overlay to create Readability of text */}
//             <div className="absolute inset-0 bg-black/50"></div>

//             <div className="relative flex flex-col gap-2 items-center justify-center px-8 text-center">

//                 <p>
//                     <span className={`${galada.className} text-4xl text-white`}>&ldquo; </span>
//                     <span className={`${galada.className} text-3xl text-white font-galada drop-shadow-lg`}>{ quote }</span>
//                     <span className={`${galada.className} text-4xl text-white`}> &rdquo;</span>
//                 </p>
                
//                 <p className="text-xl text-white drop-shadow-md">{ nativeName }</p>

//                 <RefreshButton />
//             </div>