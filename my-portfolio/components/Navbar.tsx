"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/data/translations";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  const languages: Language[] = ["tj", "ru", "en"];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-emerald-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 font-bold text-sm flex items-center justify-center border border-emerald-200 group-hover:bg-sky-100 group-hover:text-sky-700 group-hover:border-sky-200 transition">
            FK
          </span>
          <span className="font-semibold text-slate-900 tracking-tight">
            {t.name.split(" ")[0]}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center bg-slate-100/80 p-1 rounded-full border border-slate-200/70">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase transition cursor-pointer ${
                language === lang
                  ? "bg-white text-emerald-700 shadow-xs ring-1 ring-emerald-200"
                  : "text-slate-500 hover:text-sky-600"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-emerald-50 transition"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-b border-emerald-100 px-6 py-4 space-y-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-emerald-600 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase transition ${
                  language === lang
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    : "bg-slate-100 text-slate-600 hover:bg-sky-50"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}