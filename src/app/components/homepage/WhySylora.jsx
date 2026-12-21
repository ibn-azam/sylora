import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Comments,
  GraduationCap,
} from "@gravity-ui/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const benefits = [
  {
    icon: GraduationCap,
    title: "Beginner friendly",
    description:
      "Start from the basics with simple lessons designed for new learners.",
  },
  {
    icon: Comments,
    title: "Everyday language",
    description:
      "Explore useful words and phrases for familiar situations.",
  },
  {
    icon: Clock,
    title: "Learn at your pace",
    description:
      "Explore topics whenever you're ready and revisit what you've learned.",
  },
];

export default function WhySylora() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left copy */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-page px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              Why Sylora
            </p>

            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
              A calmer, clearer way to learn Sylheti
            </h2>

            <p className="mt-5 max-w-lg text-base leading-8 text-muted sm:text-lg">
              Whether you&apos;re learning for family, culture, or everyday
              conversations, start with the basics and build from there.
            </p>

            <Link
              href="/learn"
              className={`group mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-all duration-200 hover:bg-brand-dark motion-safe:hover:-translate-y-0.5 ${focusRing}`}
            >
              Start with the basics
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Benefit stack */}
          <ul className="space-y-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              const featured = index === benefits.length - 1;

              return (
                <li
                  key={benefit.title}
                  className={`flex gap-5 rounded-2xl border p-6 transition-all duration-200 motion-safe:hover:-translate-y-0.5 ${
                    featured
                      ? "border-brand-dark bg-brand-dark text-white shadow-xl shadow-brand-dark/15"
                      : "border-line bg-page/70"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      featured
                        ? "bg-white/10 text-accent"
                        : "bg-brand-soft text-brand"
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>

                  <div>
                    <h3
                      className={`text-lg font-extrabold ${
                        featured ? "text-white" : "text-brand-dark"
                      }`}
                    >
                      {benefit.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-7 ${
                        featured ? "text-brand-soft/90" : "text-muted"
                      }`}
                    >
                      {benefit.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
