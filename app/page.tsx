"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <main>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Kalau home → tampil semua section + footer */}
      {activeSection === "home" && (
        <>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />

          {/* Footer hanya di home */}
          <footer className="bg-gray-50 border-t border-gray-100 py-12">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

                {/* Kolom 1 - Identitas */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    Muhammad Nur Ramadhani
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    Seorang profesional di bidang teknologi dengan passion dalam
                    DevOps, Web Development, dan AI yang berfokus pada solusi
                    digital yang fungsional dan bermanfaat.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="https://github.com/ramaskuuuy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-gray-300 hover:border-orange-500 hover:text-orange-500 text-gray-500 flex items-center justify-center transition-colors duration-200"
                    >
                      <FaGithub size={16} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/muhammad-nur-ramadhani-3a6b91383"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-gray-300 hover:border-orange-500 hover:text-orange-500 text-gray-500 flex items-center justify-center transition-colors duration-200"
                    >
                      <FaLinkedin size={16} />
                    </a>
                    <a
                      href="mailto:mnurramadhani11@gmail.com"
                      className="w-9 h-9 rounded-full border border-gray-300 hover:border-orange-500 hover:text-orange-500 text-gray-500 flex items-center justify-center transition-colors duration-200"
                    >
                      <FaEnvelope size={16} />
                    </a>
                  </div>
                </div>

                {/* Kolom 2 - Navigasi */}
                <div>
                  <h4 className="text-sm font-bold text-gray-800 uppercase tracking-widest mb-4">
                    Navigasi
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {[
                      { key: "home", label: "Home" },
                      { key: "about", label: "Tentang" },
                      { key: "skills", label: "Skills" },
                      { key: "projects", label: "Proyek" },
                      { key: "contact", label: "Kontak" },
                    ].map((item) => (
                      <li key={item.key}>
                        <button
                          onClick={() => setActiveSection(item.key)}
                          className="text-gray-500 hover:text-orange-500 text-sm transition-colors duration-200"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Kolom 3 - Kontak */}
                <div>
                  <h4 className="text-sm font-bold text-gray-800 uppercase tracking-widest mb-4">
                    Kontak
                  </h4>
                  <ul className="flex flex-col gap-2">
                    <li className="text-gray-500 text-sm">mnurramadhani11@gmail.com</li>
                    <li className="text-gray-500 text-sm">Purwokerto, Jawa Tengah</li>
                    <li className="text-gray-500 text-sm">Indonesia</li>
                  </ul>
                </div>

              </div>

              {/* Bottom Bar */}
              <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
                <p className="text-gray-400 text-sm">
                  © 2025 Muhammad Nur Ramadhani.
                </p>
                <p className="text-gray-400 text-sm">
                  DevOps · Web Dev · AI Enthusiast
                </p>
              </div>

            </div>
          </footer>
        </>
      )}

      {activeSection === "about" && <About />}
      {activeSection === "skills" && <Skills />}
      {activeSection === "projects" && <Projects />}
      {activeSection === "contact" && <Contact />}

    </main>
  );
}