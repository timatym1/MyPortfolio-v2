import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { FieldMode, WaveFieldCanvas } from './WaveFieldCanvas';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const FIELD_MODES: { id: FieldMode; label: string }[] = [
  { id: 'ripple', label: 'Ripple' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'calm', label: 'Calm' },
];

export function Hero({ theme, onToggleTheme }: HeroProps) {
  const [mode, setMode] = useState<FieldMode>('ripple');
  const [bars, setBars] = useState<number[]>([0.28, 0.45, 0.72, 0.56, 0.84, 0.52, 0.34, 0.22]);
  const [almatyTime, setAlmatyTime] = useState<string>('');

  const handleEnergyChange = useCallback((nextBars: number[]) => {
    setBars(nextBars);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Almaty',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setAlmatyTime(`${formatted} ALMT`);
      } catch {
        setAlmatyTime('UTC+5 ALMT');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <WaveFieldCanvas mode={mode} theme={theme} onEnergyChange={handleEnergyChange} />

      {/* Main Hero Content Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-end px-6 pt-20 pb-12 lg:px-10 lg:pt-28 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Focal Anchor */}
          <div className="lg:col-span-8">
            <p
              className="mb-5 text-sm font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.role} <span aria-hidden="true">·</span> {PROFILE.location}
            </p>

            <h1
              className="font-display max-w-3xl text-[clamp(2.65rem,6.2vw,5.25rem)] font-semibold leading-[1.01] tracking-[-0.035em]"
              style={{
                color: 'var(--text-primary)',
                textWrap: 'balance',
              }}
            >
              {PROFILE.bioHeadline}
            </h1>

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              <p
                className="max-w-md text-[15px] leading-[1.6]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {PROFILE.bioLead}
              </p>

              <div className="flex flex-wrap items-center gap-5 shrink-0">
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md px-5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--accent-lime)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <span>Explore Selected Work</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Start a conversation
                </a>
              </div>
            </div>
          </div>

          {/* Right Asymmetric Editorial Signal Panel */}
          <div className="lg:col-span-4">
            <div
              className="rounded-xl border p-5 backdrop-blur-md"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--bg-surface) 84%, transparent)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div
                className="flex items-center justify-between border-b pb-3 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                <span>Signal Field</span>
                <span className="font-mono-code">Canvas 2D</span>
              </div>

              {/* Miniature Waveform Equalizer */}
              <div
                className="my-4 flex h-10 items-end gap-1.5"
                aria-hidden="true"
              >
                {bars.map((val, idx) => (
                  <span
                    key={idx}
                    className="w-1.5 rounded-xs transition-transform duration-150"
                    style={{
                      height: `${Math.max(18, Math.round(val * 100))}%`,
                      backgroundColor:
                        val > 0.55 ? 'var(--accent-lime)' : 'var(--text-muted)',
                      opacity: val > 0.55 ? 0.95 : 0.45,
                    }}
                  />
                ))}
              </div>

              <div
                className="border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Interactive Wave Grid
                </p>
                <p
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Move across the canvas to propagate a localized signal pulse across the matrix.
                </p>
              </div>

              {/* Controls: Field Mode & Theme Switch */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Wave field mode"
                  className="inline-flex items-center rounded-md border p-0.5"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-canvas)',
                  }}
                >
                  {FIELD_MODES.map((m) => {
                    const active = mode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id)}
                        className="rounded-sm px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors"
                        style={{
                          backgroundColor: active
                            ? 'var(--bg-elevated)'
                            : 'transparent',
                          color: active
                            ? 'var(--text-primary)'
                            : 'var(--text-muted)',
                        }}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={`Switch to ${theme === 'dark' ? 'Paper Light' : 'Obsidian Dark'} theme`}
                  className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                  <span>{theme === 'dark' ? 'Paper' : 'Obsidian'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div
        className="relative z-10 border-t"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 65%, transparent)',
        }}
      >
        <div
          className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-3.5 text-xs lg:px-10"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="font-mono-code">{PROFILE.coordinates}</span>
          <span className="hidden sm:inline">Move cursor to disturb the field</span>
          <span className="font-mono-code">{almatyTime || 'Almaty, KZ'}</span>
        </div>
      </div>
    </section>
  );
}
