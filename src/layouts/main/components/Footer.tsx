import { Link } from "react-router-dom";

const InstagramIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const MailIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);

const Footer = () => (
  <footer className="mt-auto border-t border-border/30 bg-surface/60 py-14 backdrop-blur-sm dark:border-border-dark/35 dark:bg-surface-dark/60">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
      <div>
        <div className="mb-4 flex items-center gap-2">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-hover text-base font-semibold text-white shadow-[0_6px_20px_-10px_rgba(164,143,122,0.8)]"
          >
            G
          </span>
          <p className="gradient-text font-display text-xl font-semibold tracking-tight">
            GlowHub
          </p>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
          Платформа для візажистів та їхніх клієнтів. Знайдіть свого майстра, переглядайте портфоліо та читайте авторські гіди з краси.
        </p>
      </div>
      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
          Навігація
        </h4>
        <ul className="space-y-2 text-sm">
          {[
            { label: "Головна", to: "/" },
            { label: "Візажисти", to: "/artists" },
            { label: "Блог", to: "/blog" },
            { label: "Про платформу", to: "/about" },
          ].map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="animated-link text-text-muted transition-colors hover:text-primary dark:text-text-muted-dark dark:hover:text-primary-light"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
          Контакти
        </h4>
        <ul className="space-y-3 text-sm">
          <li>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-primary dark:text-text-muted-dark dark:hover:text-primary-light"
            >
              <InstagramIcon />
              <span>Instagram</span>
            </a>
          </li>
          <li>
            <a
              href="mailto:hello@glowhub.example"
              className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-primary dark:text-text-muted-dark dark:hover:text-primary-light"
            >
              <MailIcon />
              <span>hello@glowhub.example</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-border/30 px-4 pt-6 text-xs text-text-muted dark:border-border-dark/35 dark:text-text-muted-dark sm:flex-row sm:px-6 lg:px-8">
      <p>© {new Date().getFullYear()} GlowHub. Усі права захищено.</p>
      <p className="opacity-80">Створено з любов'ю до краси.</p>
    </div>
  </footer>
);

export default Footer;
