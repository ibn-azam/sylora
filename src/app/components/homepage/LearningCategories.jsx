import Link from "next/link";
import {
  ArrowRight,
  Comments,
  Cup,
  Hand,
  Hashtag,
  Persons,
  Plane,
} from "@gravity-ui/icons";
import SectionHeading from "./SectionHeading";

const categories = [
  {
    title: "Greetings",
    slug: "greetings",
    icon: Hand,
    description: "Learn how to say hello and introduce yourself.",
  },
  {
    title: "Family",
    slug: "family",
    icon: Persons,
    description: "Learn words for family members and relationships.",
  },
  {
    title: "Food & Drinks",
    slug: "food-drinks",
    icon: Cup,
    description: "Explore everyday foods and drinks.",
  },
  {
    title: "Everyday Conversations",
    slug: "everyday-conversations",
    icon: Comments,
    description: "Practice useful phrases for daily life.",
  },
  {
    title: "Numbers",
    slug: "numbers",
    icon: Hashtag,
    description: "Learn to count and use numbers.",
  },
  {
    title: "Travel",
    slug: "travel",
    icon: Plane,
    description: "Learn useful words for getting around.",
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page";

export default function LearningCategories() {
  return (
    <section id="topics" className="scroll-mt-24 bg-page">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <SectionHeading
          badge="Explore topics"
          title="Popular learning categories"
          description="Choose a topic that interests you and start learning Sylheti for everyday life."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/learn/lessons?category=${category.slug}`}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:border-brand/30 hover:shadow-xl hover:shadow-brand-dark/5 motion-safe:hover:-translate-y-1 ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-soft opacity-0 blur-2xl transition-opacity duration-200 group-hover:opacity-100"
                />

                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>

                <h3 className="relative mt-5 text-xl font-extrabold text-brand-dark">
                  {category.title}
                </h3>

                <p className="relative mt-2 flex-1 text-sm leading-7 text-muted">
                  {category.description}
                </p>

                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand">
                  Explore lessons
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/learn/lessons"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-bold text-brand transition-colors hover:text-brand-dark ${focusRing}`}
          >
            Browse all lessons
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
