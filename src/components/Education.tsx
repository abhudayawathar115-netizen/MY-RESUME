import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-400">Education</p>
          <h2
            id="education-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Academic background.
          </h2>
        </div>

        {/* Clean Modern Timeline Card */}
        <div className="mt-10 relative pl-6 sm:pl-8">
          {/* Subtle vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-violet-500 via-indigo-500/60 to-slate-800"
          />
          <div
            aria-hidden="true"
            className="absolute left-[3px] top-7 h-2.5 w-2.5 rounded-full border-2 border-sky-400 bg-[#040712]"
          />

          <article className="rounded-2xl border border-slate-800/80 bg-[#090f24] p-6 transition-colors duration-200 hover:border-indigo-500/40 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#101938] text-violet-400">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {PROFILE.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-200 sm:text-base">
                    {PROFILE.university}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300 tabular-nums sm:text-right">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Bengaluru</span>
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                  <span>Expected Graduation: {PROFILE.graduationYear}</span>
                </span>
              </div>
            </div>

            <p className="mt-5 border-t border-slate-800/80 pt-5 text-sm leading-relaxed text-slate-300">
              Undergraduate studies centered on artificial intelligence principles, machine
              learning concepts, programming fundamentals, and practical software engineering.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
