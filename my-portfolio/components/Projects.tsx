"use client";

import { ExternalLink, FolderGit2, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="scroll-mt-20 max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200/80 text-sky-700 text-xs font-semibold mb-3">
          {t.projects.badge}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
          {t.projects.title}
        </h2>
        <p className="text-slate-500 text-base max-w-xl">
          {t.projects.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {t.projects.items.map((project) => {
          const isSky = project.theme === "sky";
          return (
            <article
              key={project.id}
              className="group bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div
                className={`h-40 p-6 flex flex-col justify-between ${
                  isSky ? "bg-sky-50/90" : "bg-emerald-50/90"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold bg-white/90 ${
                      isSky ? "text-sky-700" : "text-emerald-700"
                    }`}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {project.id}
                  </span>
                </div>

                <div
                  className={`w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center shadow-xs group-hover:scale-105 transition ${
                    isSky ? "text-sky-600" : "text-emerald-600"
                  }`}
                >
                  <Layers size={20} />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-emerald-700 transition">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition"
                  >
                    <FolderGit2 size={16} />
                    {t.projects.codeBtn}
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-sky-600 transition"
                  >
                    {t.projects.demoBtn}
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}