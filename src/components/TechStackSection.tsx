import { useState } from 'react';
import { TECH_STACK, TechItem } from '../data/portfolio';

type LayerFilter = 'all' | TechItem['layer'];

const LAYERS: { id: LayerFilter; label: string }[] = [
  { id: 'all', label: 'All Layers' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'backend-async', label: 'Backend & Async' },
  { id: 'frontend-ui', label: 'Frontend & UI' },
  { id: 'databases-infra', label: 'Databases & Infra' },
];

export function TechStackSection() {
  const [layer, setLayer] = useState<LayerFilter>('all');
  const [activeTech, setActiveTech] = useState<TechItem>(TECH_STACK[0]);

  const filteredTech =
    layer === 'all'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.layer === layer);

  return (
    <section
      id="stack"
      className="reveal-section border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header & Layer Filter */}
        <div
          className="flex flex-col gap-6 border-b pb-8 md:flex-row md:items-end md:justify-between"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p className="mb-2 text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
              03. Tech Stack
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Tools across the stack
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter technologies by stack layer"
            className="flex flex-wrap items-center gap-1 rounded-lg border p-1 self-start md:self-auto"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {LAYERS.map((item) => {
              const isSelected = layer === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLayer(item.id);
                    const nextList =
                      item.id === 'all'
                        ? TECH_STACK
                        : TECH_STACK.filter((t) => t.layer === item.id);
                    if (nextList.length > 0 && !nextList.some((t) => t.name === activeTech.name)) {
                      setActiveTech(nextList[0]);
                    }
                  }}
                  className="rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'var(--bg-elevated)' : 'transparent',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Selectable Technology Rows */}
          <div
            className="lg:col-span-7 divide-y border-y"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {filteredTech.map((item) => {
              const isActive = activeTech.name === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveTech(item)}
                  className="flex w-full items-center justify-between gap-4 px-3 py-4 text-left transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="font-display text-base font-medium truncate"
                      style={{
                        color: isActive ? 'var(--accent-text)' : 'var(--text-primary)',
                      }}
                    >
                      {item.name}
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-3 text-xs shrink-0"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span className="hidden sm:inline">{item.layerLabel}</span>
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                    <span className="font-mono-code">
                      {item.projects.length} {item.projects.length === 1 ? 'repo' : 'repos'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Technology Inspector */}
          <div className="lg:col-span-5">
            <div
              className="sticky top-24 rounded-xl border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <p className="text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
                {activeTech.layerLabel}
              </p>

              <h3
                className="font-display mt-2 text-2xl font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {activeTech.name}
              </h3>

              <p
                className="mt-4 text-sm leading-[1.7]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {activeTech.usage}
              </p>

              <div
                className="mt-6 border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Applied in repositories
                </p>
                <p
                  className="font-mono-code mt-2 text-xs leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {activeTech.projects.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
