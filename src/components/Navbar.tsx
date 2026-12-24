"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";

type NavLink = { name: string; href: string };

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Experience", href: "/experience" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
      style={{ color: "var(--text-secondary)" }}
      aria-label={mounted ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Toggle theme"}
      suppressHydrationWarning
    >
      {!mounted ? (
        <svg
          aria-hidden
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <AnimatePresence mode="wait">
          {theme === "dark" ? (
            <motion.svg
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </motion.svg>
          ) : (
            <motion.svg
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </motion.svg>
          )}
        </AnimatePresence>
      )}
    </button>
  );
}

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function DesktopNavLinks({ pathname, links }: { pathname: string; links: NavLink[] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className="hidden md:flex items-center relative"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {links.map((link, i) => {
        const active = isActive(link.href, pathname);
        return (
          <Link
            key={link.name}
            href={link.href}
            className="relative px-4 py-2 text-sm font-medium transition-colors rounded-full"
            style={{ color: active ? "var(--text-heading)" : "var(--text-secondary)" }}
            onMouseEnter={() => setHoveredIndex(i)}
          >
            {hoveredIndex === i && (
              <motion.span
                layoutId="nav-hover-pill"
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            {active && (
              <motion.span
                layoutId="nav-active-pill"
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{
                  background: "var(--accent-gradient)",
                  opacity: 0.22,
                  border: "1px solid var(--border-color-hover)",
                }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {active && (
                <span
                  aria-hidden
                  className="w-1 h-1 rounded-full"
                  style={{ background: "var(--accent-primary)", boxShadow: "0 0 8px var(--accent-primary)" }}
                />
              )}
              {link.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4"
    >
      <div
        className="pointer-events-auto flex items-center gap-1 px-2 py-2 rounded-full"
        style={{
          background: "var(--nav-bg)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: "var(--nav-shadow)",
          border: "1px solid var(--border-color)",
        }}
      >
        <Link
          href="/"
          className="font-display font-bold text-lg flex items-baseline gap-0.5 px-3 sm:px-4 lowercase tracking-tight"
          style={{ color: "var(--text-heading)" }}
        >
          brij<span style={{ color: "var(--accent-primary)" }}>.</span>
        </Link>

        <DesktopNavLinks pathname={pathname} links={navLinks} />


        <div className="hidden md:flex items-center gap-1 pl-2 ml-1" style={{ borderLeft: "1px solid var(--border-color)" }}>
          <ThemeToggle />
          <Link
            href="/contact"
            data-cursor="START"
            className="inline-flex items-center gap-1.5 ml-1 py-1.5 px-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--text-heading)",
              color: "var(--bg-primary)",
              border: "1px solid var(--text-heading)",
            }}
          >
            Start a project
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="w-9 h-9 flex flex-col justify-center items-center gap-1.5"
            style={{ color: "var(--text-heading)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className="w-4 h-0.5 block bg-current"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-4 h-0.5 block bg-current"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              className="w-4 h-0.5 block bg-current"
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pointer-events-auto absolute top-16 left-4 right-4 rounded-2xl overflow-hidden"
            style={{
              background: "var(--nav-bg)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow: "var(--nav-shadow)",
              border: "1px solid var(--border-color)",
            }}
          >
            <ul className="py-3 px-2 flex flex-col">
              {navLinks.map((link, i) => {
                const active = isActive(link.href, pathname);
                return (
                  <motion.li
                    key={link.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      className="block py-3 px-4 rounded-xl"
                      style={{
                        color: active ? "var(--text-heading)" : "var(--text-secondary)",
                        background: active ? "var(--bg-card)" : "transparent",
                      }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                );
              })}
              <Link
                href="/contact"
                className="btn-primary mt-2 mx-2 justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Start a project
              </Link>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
