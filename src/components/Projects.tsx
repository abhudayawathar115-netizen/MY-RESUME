import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers, Plus, RotateCcw, X } from 'lucide-react';
import { INITIAL_PROJECTS, type ProjectItem } from '../data/portfolio';

const STORAGE_KEY = 'aw_portfolio_project_tech_v1';

export function Projects() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_PROJECTS;
      const parsed = JSON.parse(saved) as Record<string, string[]>;
      return INITIAL_PROJECTS.map((project) => ({
        ...project,
        technologies: Array.isArray(parsed[project.id])
          ? parsed[project.id]
          : project.technologies,
      }));
    } catch {
      return INITIAL_PROJECTS;
    }
  });

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [newTechInput, setNewTechInput] = useState('');

  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    try {
      const techMap: Record<string, string[]> = {};
      for (const project of projects) {
        techMap[project.id] = project.technologies;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(techMap));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [projects]);

  useEffect(() => {
    if (!selectedProjectId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProjectId]);

  const handleAddTechnology = (projectId: string) => {
    const trimmed = newTechInput.trim();
    if (!trimmed) return;
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        if (p.technologies.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
          return p;
        }
        return { ...p, technologies: [...p.technologies, trimmed] };
      })
    );
    setNewTechInput('');
  };

  const handleRemoveTechnology = (projectId: string, techToRemove: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, technologies: p.technologies.filter((t) => t !== techToRemove) }
          : p
      )
    );
  };

  const handleResetTechnologies = (projectId: string) => {
    const original = INITIAL_PROJECTS.find((p) => p.id === projectId);
    if (!original) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, technologies: [...original.technologies] } : p
      )
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-400">Projects</p>
            <h2
              id="projects-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Selected builds and academic concepts.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              An honest look at what I have explored and built so far. Concept-stage projects
              are labeled transparently, and technology tags can be updated as stacks are
              finalized.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const hasImageError = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#090f24] transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-[#0c1430]"
              >
                {/* Project Visual */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProjectId(project.id);
                    setNewTechInput('');
                  }}
                  aria-label={`Inspect ${project.title} details`}
                  className="focus-ring relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#060b1c] text-left"
                >
                  {!hasImageError ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e1738] to-[#070b1a] p-6 text-center">
                      <Layers className="mb-2 h-8 w-8 text-sky-400" aria-hidden="true" />
                      <span className="text-xs font-medium text-slate-300">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#090f24]/80 to-transparent"
                  />
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Honest unboxed metadata kicker */}
                    <p className="text-xs font-medium text-sky-400">{project.statusLabel}</p>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Confirmed Technologies / Honest Unconfirmed Note */}
                    <div className="mt-5 border-t border-slate-800/70 pt-4">
                      <p className="text-xs font-medium text-slate-400">
                        {project.technologies.length > 0 ? (
                          <>
                            <span className="text-slate-500">Technologies: </span>
                            <span className="text-slate-200">
                              {project.technologies.join(' · ')}
                            </span>
                          </>
                        ) : (
                          <span className="text-slate-400">
                            {project.unconfirmedStackNote}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub (${
                        project.isPlaceholderRepo ? 'placeholder link' : 'repository'
                      })`}
                      className="focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0d1633] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-sky-400/60 hover:bg-[#131f47]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setNewTechInput('');
                      }}
                      className="focus-ring min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800/60 hover:text-white"
                    >
                      Overview &amp; Tags
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox / Editable Technology Label Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#080e21] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-[#050915]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0a122b]">
                  <Layers className="h-10 w-10 text-sky-400" aria-hidden="true" />
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label="Close project details"
                className="focus-ring absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#040712]/85 text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-400">
                <span>{selectedProject.statusLabel}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-slate-400">{selectedProject.focusArea}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              {/* Editable Technology Labels */}
              <div className="mt-6 border-t border-slate-800 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-semibold text-white">
                    Confirmed Technology Labels
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleResetTechnologies(selectedProject.id)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-slate-400 transition-colors hover:text-slate-200"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>

                {selectedProject.technologies.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap items-center gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0e1736] px-3 py-1.5 text-xs font-medium text-slate-200"
                      >
                        <span>{tech}</span>
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveTechnology(selectedProject.id, tech)
                          }
                          aria-label={`Remove ${tech}`}
                          className="focus-ring rounded p-0.5 text-slate-400 hover:text-white"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-slate-400">
                    No confirmed technologies added yet ({selectedProject.unconfirmedStackNote}).
                  </p>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddTechnology(selectedProject.id);
                  }}
                  className="mt-4 flex flex-col gap-2 sm:flex-row"
                >
                  <label htmlFor="add-tech-input" className="sr-only">
                    Add confirmed technology label
                  </label>
                  <input
                    id="add-tech-input"
                    type="text"
                    value={newTechInput}
                    onChange={(e) => setNewTechInput(e.target.value)}
                    placeholder="Add a confirmed technology (e.g. FastAPI, React)"
                    className="focus-ring min-h-[40px] flex-1 rounded-lg border border-slate-700/80 bg-[#050915] px-3 py-2 text-xs text-white placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="focus-ring inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#101a3a] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-sky-400/60"
                  >
                    <Plus className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>Add Label</span>
                  </button>
                </form>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <p className="text-xs text-slate-400">
                  {selectedProject.isPlaceholderRepo
                    ? 'Placeholder GitHub URL — update in portfolio configuration once published.'
                    : 'Public GitHub repository'}
                </p>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:from-violet-500 hover:to-blue-500"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>Open GitHub Link</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
