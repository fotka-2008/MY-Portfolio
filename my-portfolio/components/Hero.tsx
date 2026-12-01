"use client";

import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.hero.status}
          </div>

          <div className="space-y-2">
            <p className="text-lg text-slate-500 font-medium">
              {t.hero.greeting}
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
              {t.name}
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-sky-600">
              {t.hero.role}
            </p>
          </div>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition shadow-sm"
            >
              {t.hero.projectsBtn}
              <ArrowRight size={17} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-700 text-sm font-semibold border border-sky-200 hover:bg-sky-50 hover:text-sky-700 transition"
            >
              {t.hero.contactBtn}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl border border-emerald-100 p-7 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 font-bold text-xl flex items-center justify-center">
                FK
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-lg">{t.name}</h2>
                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <MapPin size={14} className="text-emerald-600" />
                  {t.hero.location}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/60">
                <span className="text-xs font-medium text-slate-500">
                  {t.hero.focusLabel}
                </span>
                <span className="text-sm font-semibold text-emerald-800">
                  {t.hero.focusValue}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-sky-50/70">
                <span className="text-xs font-medium text-slate-500">
                  {t.hero.styleLabel}
                </span>
                <span className="text-sm font-semibold text-sky-800 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-sky-500" />
                  {t.hero.styleValue}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <span className="text-xs font-medium text-slate-500">
                  {t.hero.langLabel}
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  {t.hero.langValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}