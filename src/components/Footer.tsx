import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#03050e] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-base font-bold tracking-tight text-white">
            {PROFILE.name}
            <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
              .
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.role} · {PROFILE.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="focus-ring inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            <span>Email</span>
          </a>

          <span className="text-slate-500">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
