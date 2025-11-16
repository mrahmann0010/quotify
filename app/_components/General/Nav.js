"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

function Navbar() {
  const baseClass =
    "px-2 py-2 rounded-full transition-all duration-600 text-md";
  const activeClass = "bg-activeBG text-navText";

  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`my-4 fixed top-0 left-1/2 -translate-x-1/2 ${
        scrolled
          ? "bg-navBG px-3 py-3 rounded-full backdrop-blur-[20px] saturate-[1.7] z-50"
          : "bg-transparent"
      } transition-all duration-700`}
    >
      <ul className="list-none flex gap-4 justify-center">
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
            href="/photos"
            className={`${baseClass} ${
              pathname === "/photos" ? activeClass : ""
            }`}
          >
            Photos
          </Link>
        </li>

        <li>
          <Link
            href="/about"
            className={`${baseClass} ${
              pathname === "/about" ? activeClass : ""
            }`}
          >
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
