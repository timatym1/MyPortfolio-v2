import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer
      className="border-t py-8"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div
        className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-6 text-xs sm:flex-row sm:items-center lg:px-10"
        style={{ color: 'var(--text-muted)' }}
      >
        <p>
          © {new Date().getFullYear()} {PROFILE.name} <span aria-hidden="true">·</span> {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#about" className="hover:underline underline-offset-4">
            About
          </a>
          <a href="#work" className="hover:underline underline-offset-4">
            Work
          </a>
          <a href="#stack" className="hover:underline underline-offset-4">
            Stack
          </a>
          <a href="#lab" className="hover:underline underline-offset-4">
            Lab
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
