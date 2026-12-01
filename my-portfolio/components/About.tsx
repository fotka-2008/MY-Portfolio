"use client";

import { Code2, Layout, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Code2,
      title: t.about.card1Title,
      text: t.about.card1Text,
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: Layout,
      title: t.about.card2Title,
      text: t.about.card2Text,
      bg: "bg-sky-50 text-sky-600",
    },
    {
      icon: Sparkles,
      title: t.about.card3Title,
      text: t.about.card3Text,
      bg: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <section id="about" className="scroll-mt-20 max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200/80 text-sky-700 text-xs font-semibold mb-3">
          {t.about.badge}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {t.about.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-white rounded-3xl border border-emerald-100 p-8 shadow-sm space-y-5">
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {t.about.p1}
          </p>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {t.about.p2}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-100 hover:border-sky-200 p-5 shadow-xs transition flex items-start gap-4"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.bg}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}