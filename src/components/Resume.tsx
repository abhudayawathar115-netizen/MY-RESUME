import { ArrowRight, Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0b122b] via-[#080d20] to-[#0b1533] p-8 sm:p-12">
          {/* Subtle top gradient hairline accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
          />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-sky-400">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </div>

              <h2
                id="resume-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Looking for an eager AI &amp; ML undergraduate for web development opportunities.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Download a clean summary of my academic background at {PROFILE.university},
                technical skill set, and project concepts. If you are hiring interns,
                mentoring students, or collaborating on web builds, I would be glad to connect.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={PROFILE.resumePath}
                download="Abhudaya_Wathar_Resume.pdf"
                className="focus-ring inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:from-violet-500 hover:to-blue-500 active:scale-[0.98]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>

              <a
                href="#contact"
                className="focus-ring inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700/80 bg-[#080e22] px-5 py-3 text-sm font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-sky-400/60 hover:text-white"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4 text-sky-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
