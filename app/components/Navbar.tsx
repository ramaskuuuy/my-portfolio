"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home", href: "home" },
  { label: "Tentang", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Proyek", href: "projects" },
  { label: "Kontak", href: "contact" },
];

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => setActiveSection("home")}
          className="text-xl font-bold text-gray-800 hover:text-orange-500 transition-colors duration-200"
        >
          Portfolio
        </button>

        {/* Nav Links - Desktop */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => setActiveSection(link.href)}
                className={`transition-colors duration-200 ${
                  activeSection === link.href
                    ? "text-orange-500 font-semibold"
                    : "text-gray-600 hover:text-orange-500"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          onClick={() => setActiveSection("contact")}
          className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
        >
          Hubungi Saya
        </button>

        {/* Hamburger - Mobile */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => {
                setActiveSection(link.href);
                setMenuOpen(false);
              }}
              className={`text-left transition-colors duration-200 ${
                activeSection === link.href
                  ? "text-orange-500 font-semibold"
                  : "text-gray-600 hover:text-orange-500"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}