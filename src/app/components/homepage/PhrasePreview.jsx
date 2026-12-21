"use client";

import { useId, useState } from "react";
import { BookOpen, Sparkles, TextAlignLeft } from "@gravity-ui/icons";

const phrases = [
  {
    label: "Hello",
    category: "Greetings",
    transliteration: "Assalamu alaikum",
    meaning: "Peace be upon you",
    note: "A warm, respectful greeting used throughout the day.",
  },
  {
    label: "How are you?",
    category: "Everyday",
    transliteration: "Kita khobor?",
    meaning: "What's the news? / How are you?",
    note: "A friendly way to check in with someone you know.",
  },
  {
    label: "I'm well",
    category: "Everyday",
    transliteration: "Bhala achi",
    meaning: "I'm well",
    note: "A simple, cheerful reply when someone asks how you are.",
  },
];

const tabBase =
  "rounded-lg px-2 py-2.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-brand-soft sm:text-sm";

export default function PhrasePreview() {
  const [active, setActive] = useState(0);
  const id = useId();
  const phrase = phrases[active];

  const handleKeyDown = (event, index) => {
    const { key } = event;
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) return;

    event.preventDefault();

    let next = index;
    if (key === "ArrowRight")
      next = index === phrases.length - 1 ? 0 : index + 1;
    if (key === "ArrowLeft")
      next = index === 0 ? phrases.length - 1 : index - 1;
    if (key === "Home") next = 0;
    if (key === "End") next = phrases.length - 1;

    setActive(next);
    event.currentTarget.parentElement?.children[next]?.focus();
  };

  return (
    <div className="relative">
      {/* Tinted panel behind the card */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-soft via-brand-mist to-brand-soft p-4 ring-1 ring-brand/10 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-brand/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-accent/25 blur-md"
        />

        {/* Main preview card */}
        <div className="relative rounded-3xl border border-white bg-surface p-5 shadow-xl shadow-brand-dark/10 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                Sample vocabulary
              </p>
              <h2 className="mt-1.5 text-lg font-extrabold text-brand-dark sm:text-xl">
                A friendly first word
              </h2>
            </div>

            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand"
            >
              <BookOpen size={22} />
            </div>
          </div>

          <div
            key={active}
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab-${active}`}
            tabIndex={0}
            className="mt-5 rounded-2xl border border-line bg-page p-5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:animate-fade-up sm:p-6"
          >
            <span className="inline-flex items-center rounded-full bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand ring-1 ring-line">
              {phrase.category}
            </span>

            <p className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-brand-dark sm:text-[28px]">
              {phrase.transliteration}
            </p>

            <p className="mt-2 text-base leading-7 text-muted">
              {phrase.meaning}
            </p>

            <p className="mx-auto mt-3 max-w-[17rem] text-xs leading-6 text-muted/90">
              {phrase.note}
            </p>
          </div>

          {/* Word switcher */}
          <div className="mt-5">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Try another word
            </p>

            <div
              role="tablist"
              aria-label="Sample Sylheti words and phrases"
              className="grid grid-cols-3 gap-1 rounded-xl bg-brand-soft/80 p-1"
            >
              {phrases.map((item, index) => {
                const selected = index === active;

                return (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${index}`}
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`${tabBase} ${
                      selected
                        ? "bg-surface text-brand shadow-sm"
                        : "text-muted hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
            <p className="flex items-center gap-2 text-xs font-medium text-muted">
              <TextAlignLeft size={15} aria-hidden="true" />
              Written the way it sounds
            </p>
            <Sparkles
              size={16}
              aria-hidden="true"
              className="shrink-0 text-accent-ink"
            />
          </div>
        </div>
      </div>

      {/* Floating note */}
      <div className="absolute -bottom-7 left-4 hidden items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 pr-5 shadow-lg shadow-brand-dark/10 sm:flex">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink"
        >
          <Sparkles size={18} />
        </div>
        <div>
          <p className="text-sm font-bold text-brand-dark">
            Learn at your pace
          </p>
          <p className="text-xs text-muted">Short lessons, useful words</p>
        </div>
      </div>
    </div>
  );
}
