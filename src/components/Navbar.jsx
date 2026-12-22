import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { profile } from "../constants";

const NAV_LINKS = [
  { title: "Projects", href: "/#projects" },
  { title: "About", href: "/#about" },
  { title: "Skills", href: "/#skills" },
  { title: "CAD projects", href: "/cad-projects", isRoute: true },
  { title: "Experience", href: "/#experience" },
  { title: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsActive(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={`z-30 fixed top-0 left-0 w-full transition-colors duration-300 ${
        scrolled
          ? "backdrop-blur-xl border-b border-orange-500/15 bg-[#171816]/90"
          : "border-b border-transparent bg-[#171816]/60 backdrop-blur-md"
      }`}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto px-6 sm:px-16 py-4">
        <Link
          to="/" onClick={() => window.scrollTo(0,0)}
          className="flex items-center gap-3 group shrink-0"
          aria-label="Satvik Gupta Home"
        >
          <span className="signature">SG<span>.</span></span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) =>
            link.isRoute ? (
              <Link
                key={link.title}
                to={link.href}
                className={`text-xs font-medium tracking-normal transition-colors ${
                  location.pathname === link.href
                    ? "text-orange-300"
                    : "text-stone-300 hover:text-orange-300"
                }`}
              >
                {link.title}
              </Link>
            ) : (
              <a
                key={link.title}
                href={link.href}
                className="text-xs font-medium tracking-normal text-stone-300 hover:text-orange-300 transition-colors"
              >
                {link.title}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={profile.resumePath}
            download="Satvik-Gupta-Resume.pdf"
            className="nav-download"
          >
            ↓ Résumé
          </a>

          <button
            type="button"
            onClick={() => setIsActive((v) => !v)}
            aria-expanded={isActive}
            aria-label={isActive ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden flex items-center justify-center px-3 py-2 rounded border border-white/10 bg-white/[0.04] hover:border-orange-400/40 text-xs font-medium tracking-normal text-white transition-colors"
          >
            {isActive ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-b border-orange-500/20 bg-[#171816]/95 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) =>
                link.isRoute ? (
                  <Link
                    key={link.title}
                    to={link.href}
                    onClick={() => setIsActive(false)}
                    className="py-1.5 text-sm font-semibold tracking-normal text-orange-200 hover:text-white"
                  >
                    {link.title}
                  </Link>
                ) : (
                  <a
                    key={link.title}
                    href={link.href}
                    onClick={() => setIsActive(false)}
                    className="py-1.5 text-sm font-semibold tracking-normal text-stone-200 hover:text-orange-300"
                  >
                    {link.title}
                  </a>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
