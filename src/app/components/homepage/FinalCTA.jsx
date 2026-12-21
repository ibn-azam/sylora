import Link from "next/link";
import { ArrowRight, BookOpen, Check } from "@gravity-ui/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark";

const reassurance = [
  "Beginner friendly",
  "No prior knowledge needed",
  "Learn at your own pace",
];

export default function FinalCTA() {
  return (
    <section className="bg-surface px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-dark px-6 py-16 text-center sm:px-12 sm:py-20">
        {/* Decorations */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent/10 blur-2xl"
        />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-soft">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            Start your journey
          </span>

          <h2 className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to learn Sylheti?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-brand-soft/90">
            Take your first step toward understanding and speaking Sylheti, one
            word at a time.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/learn"
              className={`group inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent px-7 py-4 text-sm font-bold text-brand-dark shadow-lg shadow-black/10 transition-all duration-200 hover:bg-[#ffd078] motion-safe:hover:-translate-y-0.5 ${focusRing}`}
            >
              Start learning
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/learn/lessons"
              className={`inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition-all duration-200 hover:bg-white/10 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark`}
            >
              <BookOpen size={18} aria-hidden="true" />
              Browse lessons
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            {reassurance.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-xs font-semibold text-brand-soft/85"
              >
                <Check
                  size={14}
                  aria-hidden="true"
                  className="text-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
