import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      className="reveal-section border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Asymmetric 12-Column Editorial Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p
              className="mb-3 text-xs font-medium"
              style={{ color: 'var(--accent-text)' }}
            >
              01. Profile & Approach
            </p>
            <h2
              className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] sm:text-4xl"
              style={{
                color: 'var(--text-primary)',
                textWrap: 'balance',
              }}
            >
              Applied intelligence built on solid backend fundamentals.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-2xl text-base leading-[1.7]"
                style={{
                  color: index === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 3-Column Engineering Pillars Strip */}
        <div
          className="mt-16 grid grid-cols-1 border-t md:grid-cols-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {PROFILE.pillars.map((pillar, idx) => (
            <div
              key={pillar.index}
              className={`py-8 ${
                idx < PROFILE.pillars.length - 1 ? 'md:border-r md:pr-8' : ''
              } ${idx > 0 ? 'border-t md:border-t-0 md:pl-8' : ''}`}
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span
                className="font-mono-code text-xs"
                style={{ color: 'var(--accent-text)' }}
              >
                {pillar.index}
              </span>
              <h3
                className="font-display mt-3 text-xl font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {pillar.title}
              </h3>
              <p
                className="mt-2.5 text-sm leading-[1.65]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
