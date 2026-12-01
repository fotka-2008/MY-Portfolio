"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 max-w-6xl mx-auto px-6 py-24">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold mb-4">
          {t.contact.badge}
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
          {t.contact.title}
        </h2>
        <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="bg-white rounded-[2rem] border border-emerald-100 shadow-sm p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {t.contact.infoTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                {t.contact.infoText}
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="tel:+992945009090"
                className="flex items-center gap-4 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 hover:bg-emerald-100/70 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-700 mb-0.5">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="text-lg font-bold text-slate-900 tracking-wide">
                    +992 945 00 90 90
                  </p>
                </div>
              </a>

              <a
                href="mailto:fotima.kamolova@example.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-sky-50/70 border border-sky-200/70 hover:bg-sky-100/70 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-sky-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-xs font-medium text-sky-700 mb-0.5">
                    {t.contact.emailLabel}
                  </p>
                  <p className="text-base font-semibold text-slate-900 break-all">
                    fotima.kamolova@example.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="w-12 h-12 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-xs">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-0.5">
                    {t.contact.locationLabel}
                  </p>
                  <p className="text-base font-semibold text-slate-900">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50/70 rounded-3xl border border-slate-100 p-6 sm:p-8">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {t.contact.successTitle}
                </h3>
                <p className="text-slate-500 max-w-sm mx-auto">
                  {t.contact.successText}
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-white border border-emerald-200 text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition cursor-pointer"
                >
                  {t.contact.sendAgain}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {t.contact.emailInputLabel}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition shadow-sm cursor-pointer"
                >
                  {t.contact.sendBtn}
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}