"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#home", label: "~/home" },
  { href: "#experience", label: "~/experience" },
  { href: "#about", label: "~/about" },
  { href: "#skills", label: "~/skills" },
  { href: "#projects", label: "~/projects" },
  { href: "#certifications", label: "~/certs" },
  { href: "#contact", label: "~/contact" },
];

const pageLinks = [
  { href: "/blog", label: "/blog" },
  { href: "/jobs-intel", label: "/jobs-intel" },
  { href: "/resume", label: "/resume" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("light");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-terminal-bg/95 backdrop-blur-md border-b border-terminal-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-mono text-terminal-green font-bold text-lg glow-text">
            MSK<span className="animate-blink">_</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-sm text-gray-400 hover:text-terminal-green px-3 py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="w-px h-6 bg-terminal-border mx-2" />
            {pageLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-sm text-terminal-cyan hover:text-terminal-green px-3 py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="ml-4 p-2 text-gray-400 hover:text-terminal-green transition-colors font-mono text-sm"
              aria-label="Toggle theme"
            >
              {isDark ? "[light]" : "[dark]"}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden font-mono text-terminal-green text-sm"
          >
            {isOpen ? "[close]" : "[menu]"}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-terminal-border mt-2 pt-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-sm text-gray-400 hover:text-terminal-green px-3 py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-terminal-border my-2" />
              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-sm text-terminal-cyan hover:text-terminal-green px-3 py-2 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={toggleTheme}
                className="font-mono text-sm text-gray-400 hover:text-terminal-green px-3 py-2 text-left transition-colors"
              >
                {isDark ? "[switch to light mode]" : "[switch to dark mode]"}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
