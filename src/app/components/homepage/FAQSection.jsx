"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Sparkles } from "@gravity-ui/icons";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page";

const faqs = [
  {
    question: "Do I need to know any Sylheti before starting?",
    answer:
      "No. Sylora is designed for beginners, so you can start with the basics.",
  },
  {
    question: "How are Sylheti words written?",
    answer:
      "Our lessons use English letters to represent Sylheti pronunciation, alongside English meanings.",
  },
  {
    question: "Can I learn at my own pace?",
    answer:
      "Yes. You can explore topics and revisit lessons whenever you want.",
  },
  {
    question: "Does everyone pronounce Sylheti words the same way?",
    answer:
      "Pronunciation can vary by region and speaker. Sylora aims to acknowledge these variations rather than present one pronunciation as universal.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-page">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand shadow-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              FAQ
            </p>

            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl">
              Questions, answered
            </h2>

            <p className="mt-4 max-w-md text-base leading-8 text-muted">
              Everything you might want to know before your first lesson.
            </p>

            <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
              <p className="flex items-center gap-2 text-sm font-extrabold text-brand-dark">
                <Sparkles
                  size={16}
                  aria-hidden="true"
                  className="text-accent-ink"
                />
                Still curious?
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                The best way to understand Sylora is to try a lesson and see how
                it feels.
              </p>
              <Link
                href="/learn"
                className={`group mt-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-brand transition-colors hover:text-brand-dark ${focusRing}`}
              >
                Explore lessons
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-surface transition-colors duration-200 ${
                    isOpen
                      ? "border-brand/30 shadow-sm shadow-brand-dark/5"
                      : "border-line hover:border-brand/20"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className={`flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-sm font-bold text-brand-dark transition-colors sm:px-6 sm:text-base ${focusRing}`}
                    >
                      {faq.question}

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isOpen
                            ? "rotate-180 bg-brand text-white"
                            : "bg-brand-soft text-brand"
                        }`}
                      >
                        <ChevronDown size={17} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-muted sm:px-6 sm:pb-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
