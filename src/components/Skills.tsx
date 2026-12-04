import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-400">Technical Skills</p>
          <h2
            id="skills-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Core languages, web technologies, databases, and tools.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Foundational skills and technologies I am actively learning and applying across
            academic coursework and personal development projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <article
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#090f24] p-6 transition-all duration-200 hover:border-indigo-500/40 hover:bg-[#0c1430] sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#101938] text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{category.title}</h3>
                      <p className="text-xs text-slate-400">{category.summary}</p>
                    </div>
                  </div>

                  {/* Clean hairline-divided skill list without pill boxes or fake percentages */}
                  <ul className="mt-6 divide-y divide-slate-800/70 border-t border-slate-800/70">
                    {category.skills.map((skill, idx) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between py-3 text-sm font-medium text-slate-200"
                      >
                        <span>{skill}</span>
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
