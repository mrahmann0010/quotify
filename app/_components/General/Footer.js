"use client";

export default function Footer() {
  return (
    <footer className="w-full mt-16 bg-transparent text-white overflow-hidden border-t border-white/20 pt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10 px-4 md:px-0 text-center md:text-left items-center md:items-start">
        {/* About */}
        <div className="flex-1 max-w-md">
          <h3 className="text-lg font-semibold text-yellow-300 mb-2">
            About Me
          </h3>
          <p className="text-gray-200 leading-relaxed">
            I&apos;m Moshiur — someone who loves to
            <span className="text-yellow-300 font-medium"> read</span>,
            <span className="text-yellow-300 font-medium"> watch movies</span>,
            and <span className="text-yellow-300 font-medium"> travel</span>.
            This little corner holds the words that move me.
          </p>
        </div>

        {/* Contact */}
        <div className="flex-1 max-w-md">
          <h3 className="text-lg font-semibold text-yellow-300 mb-2">
            Contact
          </h3>
          <p className="text-gray-200">mrahmanromel@gmail.com</p>
        </div>

        {/* Spotify */}
        <div className="flex-1 max-w-md">
          <h3 className="text-lg font-semibold text-yellow-300 mb-2">
            On Repeat 🎧
          </h3>

          <div className="rounded-xl overflow-hidden shadow-lg shadow-black/30 w-full max-w-sm mx-auto md:mx-0">
            <iframe
              style={{ borderRadius: "12px" }}
              src="https://open.spotify.com/embed/track/5HNCy40Ni5BZJFw1TKzRsC?utm_source=generator"
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="w-full text-center text-gray-400 text-sm mt-12 pb-6">
        <p className="italic text-gray-300 mt-3 border-l-2 border-yellow-400 md:pl-3 pl-0 md:border-l-2 border-none md:mx-0 mx-auto">
          “The proper function of man is to live, not to exist. I shall not
          waste my days in trying to prolong them. I shall use my time.” - Jack
          London
        </p>
      </div>
    </footer>
  );
}
