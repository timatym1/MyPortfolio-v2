import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'github' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'github') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Fallback selection copy if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    }
  };

  return (
    <section
      id="contact"
      className="reveal-section py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
              05. Contact
            </p>
            <h2
              className="font-display max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl"
              style={{
                color: 'var(--text-primary)',
                textWrap: 'balance',
              }}
            >
              Let&apos;s build something thoughtful together.
            </h2>
            <p
              className="mt-5 max-w-md text-base leading-[1.65]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Open to AI Engineering roles, backend internships, and open-source collaborations from {PROFILE.location} or remotely.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end gap-4">
            {/* Email Card */}
            <div
              className="flex flex-col justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="min-w-0">
                <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display mt-1 block truncate text-lg font-medium hover:underline underline-offset-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                    color: copiedField === 'email' ? 'var(--accent-text)' : 'var(--text-primary)',
                  }}
                >
                  {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--accent-lime)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* GitHub Card */}
            <div
              className="flex flex-col justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="min-w-0">
                <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  GitHub
                </p>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display mt-1 block truncate text-lg font-medium hover:underline underline-offset-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  github.com/{PROFILE.handle}
                </a>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.githubUrl, 'github')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                    color: copiedField === 'github' ? 'var(--accent-text)' : 'var(--text-primary)',
                  }}
                >
                  {copiedField === 'github' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedField === 'github' ? 'Copied' : 'Copy'}</span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>Profile</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
