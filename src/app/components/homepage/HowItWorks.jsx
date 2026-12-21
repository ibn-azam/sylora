import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CircleCheck,
  Sparkles,
  TextAlignLeft,
} from "@gravity-ui/icons";
import SectionHeading from "./SectionHeading";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const steps = [
  {
    number: "01",
    title: "Choose a lesson",
    description:
      "Start with beginner-friendly lessons organized by everyday topics.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Learn new words",
    description:
      "Discover Sylheti words and phrases with easy-to-understand English meanings.",
    icon: TextAlignLeft,
  },
  {
    number: "03",
    title: "Practice and grow",
    description:
      "Review what you've learned and build confidence through regular practice.",
    icon: CircleCheck,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-brand-soft/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <SectionHeading
          badge="How it works"
          title={
            <>
              Learn Sylheti in{" "}
              <span className="relative inline-block text-brand">
                three simple steps
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-2.5 w-full"
                  viewBox="0 0 220 12"
                  preserveAspectRatio="none"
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
            </>
          }
          description="Learning a new language doesn't have to be complicated. Start small, practice regularly, and grow your confidence."
        />

        <div className="relative mt-14">
          {/* Dashed connector between steps */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[16%] top-14 hidden border-t-2 border-dashed border-line md:block"
          />

          <ol className="relative grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.number}
                  className="group relative rounded-2xl border border-line bg-surface p-7 shadow-sm shadow-brand-dark/5 transition-all duration-200 hover:border-brand/25 hover:shadow-lg hover:shadow-brand-dark/5 motion-safe:hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-4xl font-extrabold tracking-tight text-brand-soft"
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold text-brand-dark">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 sm:mt-14">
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

          <p className="flex items-center gap-2 text-xs font-medium text-muted">
            <Sparkles
              size={14}
              aria-hidden="true"
              className="text-accent-ink"
            />
            No prior knowledge needed
          </p>
        </div>
      </div>
    </section>
  );
}
