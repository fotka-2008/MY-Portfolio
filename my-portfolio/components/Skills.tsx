"use client";

import { Code, Palette, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Skills() {
  const { t } = useLanguage();

  const skillGroups = [
    {
      title: t.skills.cat1,
      icon: Code,
      iconBg: "bg-emerald-50 text-emerald-600",
      borderColor: "border-emerald-100 hover:border-emerald-200",
      badgeStyle: "bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100",
      items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
      title: t.skills.cat2,
      icon: Palette,
      iconBg: "bg-sky-50 text-sky-600",
      borderColor: "border-sky-100 hover:border-sky-200",
      badgeStyle: "bg-sky-50/70 text-sky-800 hover:bg-sky-100",
      items: ["Tailwind CSS", "Responsive Design", "Figma", "UI/UX Basics", "CSS Grid", "Flexbox"],
    },
    {
      title: t.skills.cat3,
      icon: Wrench,
      iconBg: "bg-emerald-50 text-emerald-600",
      borderColor: "border-emerald-100 hover:border-sky-200",
      badgeStyle: "bg-slate-100/80 text-slate-700 hover:bg-sky-50 hover:text-sky-700",
      items: ["Git", "GitHub", "VS Code", "npm", "REST API", "Vercel"],
    },
  ];

  return (
    <section id="skills" className="scroll-mt-20 max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold mb-3">
          {t.skills.badge}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
          {t.skills.title}
        </h2>
        <p className="text-slate-500 text-base max-w-xl">
          {t.skills.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.title}
              className={`bg-white rounded-3xl border p-7 shadow-sm transition ${group.borderColor}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${group.iconBg}`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3.5 py-1.5 rounded-xl text-sm font-medium transition cursor-default ${group.badgeStyle}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}