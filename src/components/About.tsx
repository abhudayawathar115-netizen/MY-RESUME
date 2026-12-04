import { BookOpen, BrainCircuit, Code2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const HIGHLIGHT_ICONS = {
  aiml: BrainCircuit,
  web: Code2,
  learning: BookOpen,
} as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Section Title & Narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-sky-400">About Me</p>
            <h2
              id="about-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Building a strong foundation in AI, ML, and web engineering.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutParagraph}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span>{PROFILE.university}</span>
              <span aria-hidden="true">·</span>
              <span>Class of {PROFILE.graduationYear}</span>
            </div>
          </div>

          {/* Three Highlight Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {PROFILE.aboutHighlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.id];
              return (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-slate-800/80 bg-[#090f24] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-[#0d1530]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#101938] text-sky-400 transition-colors group-hover:border-violet-400/50 group-hover:text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
