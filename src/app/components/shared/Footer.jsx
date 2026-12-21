import Link from "next/link";
import { ArrowUpRight, BookOpen } from "@gravity-ui/icons";

const footerLinks = {
  Explore: [
    { name: "Home", href: "/" },
    { name: "Start Learning", href: "/learn" },
    { name: "About Sylora", href: "/about" },
  ],
  Account: [
    { name: "Log in", href: "/login" },
    { name: "Create Account", href: "/register" },
    { name: "My Progress", href: "/learn/progress" },
  ],
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 lg:px-10 lg:pt-16">
        {/* Main footer */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-12 sm:gap-x-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2">
            <Link
              href="/"
              aria-label="Sylora — home"
              className={`inline-flex items-center gap-2.5 rounded-xl ${focusRing}`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-white shadow-sm shadow-brand/25">
                <BookOpen size={21} aria-hidden="true" />
              </span>

              <span className="flex flex-col">
                <span className="text-2xl font-extrabold leading-none tracking-tight text-brand-dark">
                  sylora
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  Learn Sylheti
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              Learn Sylheti, naturally. Discover the beauty of the Sylheti
              language through simple lessons, useful vocabulary, and everyday
              conversations.
            </p>

            <Link
              href="/learn"
              className={`group mt-5 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-brand transition-colors hover:text-brand-dark ${focusRing}`}
            >
              Start learning
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <nav key={title} aria-label={`Footer ${title}`}>
              <h2 className="mb-5 text-sm font-extrabold text-brand-dark">
                {title}
              </h2>

              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`-mx-2 inline-block rounded-lg px-2 py-1.5 text-sm text-muted transition-colors hover:text-brand ${focusRing}`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Sylora. All rights reserved.
          </p>

          <p className="text-xs font-medium text-muted">
            Made with care for the Sylheti language.
          </p>
        </div>
      </div>
    </footer>
  );
}
