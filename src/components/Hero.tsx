import { useState } from 'react';
import { ArrowDown, ArrowRight, Code2, Download } from 'lucide-react';
import { HERO_VISUAL, PROFILE } from '../data/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/60 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Ambient subtle gradient wash behind the hero grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/15 via-indigo-500/10 to-sky-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-5 flex items-center gap-3 text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-gradient-to-r from-violet-400 to-sky-400"
              />
              <span>{PROFILE.badge}</span>
            </p>

            <h1 className="max-w-2xl text-[clamp(2.25rem,4.6vw,3.9rem)] font-extrabold leading-[1.1] tracking-tight text-white">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                {PROFILE.name}.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:from-violet-500 hover:to-blue-500 active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Abhudaya_Wathar_Resume.pdf"
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0b1228] px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-sky-400/60 hover:bg-[#111a38]"
              >
                <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Developer Visual */}
          <div className="flex items-stretch lg:col-span-5">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090f24] shadow-2xl shadow-indigo-950/30">
              {!imageError ? (
                <img
                  src={HERO_VISUAL.src}
                  alt={HERO_VISUAL.alt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImageError(true)}
                  className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 hover:scale-[1.02] sm:min-h-[340px]"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0c1430] via-[#090d1f] to-[#0e193a] p-8 text-center">
                  <Code2 className="mb-3 h-10 w-10 text-sky-400" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-200">{PROFILE.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{PROFILE.university}</p>
                </div>
              )}

              {/* Subtle bottom vignette for seamless blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#040712]/70 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="focus-ring group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-sky-400 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
