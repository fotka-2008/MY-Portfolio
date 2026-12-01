"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-emerald-100 bg-white/80">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center border border-emerald-200">
            FK
          </span>
          <p className="text-sm text-slate-500">
            © 2026 <span className="font-semibold text-slate-800">{t.name}</span>. {t.footer.rights}
          </p>
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-600 transition"
        >
          {t.footer.backToTop}
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}