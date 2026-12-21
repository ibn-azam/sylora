import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  TextAlignLeft,
} from "@gravity-ui/icons";
import PhrasePreview from "./PhrasePreview";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page";

const features = [
  { icon: BookOpen, label: "Short, simple lessons" },
  { icon: TextAlignLeft, label: "Easy-to-read transliteration" },
  { icon: Sparkles, label: "Practical everyday phrases" },
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-page">
      {/* Background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand-soft blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-32 lg:pt-24">
        {/* Left content */}
        <div className="motion-safe:animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface px-4 py-1.5 text-sm font-bold text-brand shadow-sm">
            <Sparkles
              size={15}
              aria-hidden="true"
              className="text-accent-ink"
            />
            Learn Sylheti, naturally
          </p>

          <h1 className="mt-6 max-w-xl text-balance text-4xl font-extrabold leading-[1.12] tracking-tight text-brand-dark sm:text-5xl lg:text-[3.6rem]">
            Start speaking{" "}
            <span className="relative inline-block text-brand">
              Sylheti
              <svg
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 220 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 8C55 1 158 1 216 7"
                  stroke="#F2B84B"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            , one word at a time.
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-muted sm:text-lg">
            Learn everyday Sylheti words and phrases through short, friendly
            lessons with clear transliteration and simple English meanings.
          </p>

          <div className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
            <Link
              href="/learn"
              className={`group inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand px-7 py-4 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-all duration-200 hover:bg-brand-dark hover:shadow-xl motion-safe:hover:-translate-y-0.5 ${focusRing}`}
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
              className={`inline-flex items-center justify-center gap-2.5 rounded-xl border border-line bg-surface px-7 py-4 text-sm font-bold text-brand-dark transition-all duration-200 hover:border-brand/40 hover:bg-brand-soft motion-safe:hover:-translate-y-0.5 ${focusRing}`}
            >
              <BookOpen size={18} aria-hidden="true" />
              Explore lessons
            </Link>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-7">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon size={15} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-muted">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
          <PhrasePreview />
        </div>
      </div>
    </section>
  );
}
