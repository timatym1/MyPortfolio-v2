import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal Surface */}
      <div
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Top Header */}
        <div
          className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b px-6 py-4 backdrop-blur-md sm:px-8"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 90%, transparent)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center gap-3 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            <span className="font-mono-code" style={{ color: 'var(--accent-text)' }}>
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-code">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors hover:border-[var(--border-strong)]"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Repository Link */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3
                id="case-study-title"
                className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-base" style={{ color: 'var(--text-secondary)' }}>
                {project.subtitle}
              </p>
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent-lime)',
                color: 'var(--accent-ink)',
              }}
            >
              <span>Inspect on GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Architectural Diagram */}
          <div
            className="h-56 w-full overflow-hidden rounded-xl border p-4 sm:h-64"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <ProjectVisual projectId={project.id} />
          </div>

          {/* Problem & Solution Grid */}
          <div
            className="grid grid-cols-1 gap-8 border-t pt-8 md:grid-cols-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div>
              <h4
                className="text-xs font-semibold tracking-wide"
                style={{ color: 'var(--accent-text)' }}
              >
                Problem Addressed
              </h4>
              <p
                className="mt-2.5 text-sm leading-[1.7]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.problem}
              </p>
            </div>

            <div>
              <h4
                className="text-xs font-semibold tracking-wide"
                style={{ color: 'var(--accent-text)' }}
              >
                What I Built
              </h4>
              <p
                className="mt-2.5 text-sm leading-[1.7]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.built}
              </p>
            </div>
          </div>

          {/* Technical Challenges Explored */}
          <div className="border-t pt-8" style={{ borderColor: 'var(--border-hairline)' }}>
            <h4
              className="text-xs font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              Technical Challenges Explored
            </h4>
            <ul className="mt-4 space-y-3">
              {project.challenges.map((challenge, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-[1.65]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span
                    className="font-mono-code mt-0.5 text-xs shrink-0"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    0{i + 1}
                  </span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pipeline / System Architecture */}
          <div className="border-t pt-8" style={{ borderColor: 'var(--border-hairline)' }}>
            <h4
              className="text-xs font-semibold tracking-wide"
              style={{ color: 'var(--accent-text)' }}
            >
              System Flow
            </h4>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.architecture.map((step) => (
                <div
                  key={step.stage}
                  className="rounded-lg border p-4"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <span
                    className="font-mono-code text-xs"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {step.stage}
                  </span>
                  <p
                    className="mt-2 text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {step.title}
                  </p>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used (Clean unboxed typography) */}
          <div className="border-t pt-6" style={{ borderColor: 'var(--border-hairline)' }}>
            <h4
              className="text-xs font-semibold tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              Technologies Used
            </h4>
            <p
              className="font-mono-code mt-2.5 text-xs leading-relaxed"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
