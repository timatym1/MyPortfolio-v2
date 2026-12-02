import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy, ProjectCategory } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

type FilterOption = 'all' | ProjectCategory;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-civic', label: 'AI & Civic Tech' },
  { id: 'async-systems', label: 'Async Systems' },
  { id: 'data-engineering', label: 'Data Engineering' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="work"
      className="reveal-section border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Section Header + Interactive Filter */}
        <div className="flex flex-col gap-6 border-b pb-8 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <p className="mb-2 text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
              02. Selected Work
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Open-source case studies
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 rounded-lg border p-1 self-start md:self-auto"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className="rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Editorial List */}
        <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {visibleProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {/* Visual Schematic Panel */}
                <div
                  className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title} case study`}
                    className="group relative block h-64 w-full overflow-hidden rounded-xl border p-4 text-left transition-colors duration-200 hover:border-[var(--border-strong)] sm:h-72"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                      <ProjectVisual projectId={project.id} />
                    </div>
                  </button>
                </div>

                {/* Case Study Overview */}
                <div
                  className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div
                    className="flex flex-wrap items-center gap-2 text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span className="font-mono-code" style={{ color: 'var(--accent-text)' }}>
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.primaryLanguage}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-code">{project.year}</span>
                  </div>

                  <h3
                    className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mt-1 text-sm font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.subtitle}
                  </p>

                  <p
                    className="mt-4 text-sm leading-[1.7] sm:text-[15px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.summary}
                  </p>

                  {/* Concise Technical Stack Line (Zero Pills) */}
                  <p
                    className="font-mono-code mt-5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {project.technologies.slice(0, 6).join(' · ')}
                  </p>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors hover:border-[var(--border-strong)]"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Maximize2 size={14} aria-hidden="true" />
                      <span>Read Case Study</span>
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      <span>{project.repoName}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
