// "use client";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";

// function Navbar() {
//   const baseClass =
//     "px-2 py-2 rounded-full transition-all duration-600 text-md";
//   const activeClass = "bg-activeBG text-navText";

//   const [scrolled, setScrolled] = useState(false);
//   const pathname = usePathname();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <nav
//       className={`my-4 fixed top-0 left-1/2 -translate-x-1/2 ${
//         scrolled
//           ? "bg-navBG px-3 py-3 rounded-full backdrop-blur-[20px] saturate-[1.7] z-50"
//           : "bg-transparent"
//       } transition-all duration-700`}
//     >
//       <ul className="list-none flex gap-4 justify-center">
//         <li>
//           <Link
//             href="/"
//             className={`${baseClass} ${pathname === "/" ? activeClass : ""}`}
//           >
//             Home
//           </Link>
//         </li>

//         <li>
//           <Link
//             href="/quotes"
//             className={`${baseClass} ${
//               pathname === "/quotes" ? activeClass : ""
//             }`}
//           >
//             Quotes
//           </Link>
//         </li>

//         <li>
//           <Link
//             href="/reviews"
//             className={`${baseClass} ${
//               pathname === "/reviews" ? activeClass : ""
//             }`}
//           >
//             Reviews
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;

// Final Version
// "use client";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";

// function Navbar() {
//   const baseClass =
//     "px-2 py-2 rounded-full transition-all duration-600 text-md";
//   const activeClass = "bg-activeBG text-navText";

//   const [scrolled, setScrolled] = useState(false);
//   const pathname = usePathname();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <nav
//       className={`
//         fixed top-0 left-1/2 -translate-x-1/2
//         pointer-events-auto z-[9999]
//         my-4 transition-all duration-700
//         ${
//           scrolled
//             ? "bg-navBG px-3 py-3 rounded-full backdrop-blur-[20px] saturate-[1.7]"
//             : "bg-transparent"
//         }
//       `}
//     >
//       <ul className="list-none flex gap-4 justify-center">
//         <li>
//           <Link
//             href="/"
//             className={`${baseClass} ${pathname === "/" ? activeClass : ""}`}
//           >
//             Home
//           </Link>
//         </li>

//         <li>
//           <Link
//             href="/quotes"
//             className={`${baseClass} ${
//               pathname === "/quotes" ? activeClass : ""
//             }`}
//           >
//             Quotes
//           </Link>
//         </li>

//         <li>
//           <Link
//             href="/reviews"
//             className={`${baseClass} ${
//               pathname === "/reviews" ? activeClass : ""
//             }`}
//           >
//             Reviews
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;

"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const baseClass =
    "px-4 py-2 rounded-full transition-all duration-300 text-white font-medium text-md";
  const activeClass = "bg-white/20 backdrop-blur-md shadow-md scale-105";

  return (
    <nav
      className={`
        fixed top-4 left-1/2 -translate-x-1/2 z-[9999] 
        pointer-events-auto transition-all duration-500
        ${
          scrolled
            ? "bg-black/50 backdrop-blur-lg px-4 py-4 rounded-full"
            : "bg-transparent"
        }
      `}
    >
      <ul className="flex gap-4 justify-center items-center">
        <li>
          <Link
            href="/"
            className={`${baseClass} ${pathname === "/" ? activeClass : ""}`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/quotes"
            className={`${baseClass} ${
              pathname === "/quotes" ? activeClass : ""
            }`}
          >
            Quotes
          </Link>
        </li>
        <li>
          <Link
            href="/reviews"
            className={`${baseClass} ${
              pathname === "/reviews" ? activeClass : ""
            }`}
          >
            Reviews
          </Link>
        </li>
      </ul>
    </nav>
  );
}
