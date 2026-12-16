"use client";

import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqSection({
  items,
  title = "Questions fréquentes",
  eyebrow = "Informations pratiques",
}: {
  items: FaqItem[];
  title?: string;
  eyebrow?: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="py-16 md:py-24 bg-[var(--light-cream)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-[920px] px-5 lg:px-10">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--dark-grey)]">{title}</h2>
        </div>

        <div className="divide-y divide-[var(--dark-cream)] border-y border-[var(--dark-cream)] bg-white">
          {items.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[var(--light-cream)]/60 transition-colors"
                >
                  <span className="font-serif text-lg md:text-xl text-[var(--dark-grey)]">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 text-xl text-[var(--forest-green)] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm md:text-base text-[var(--light-grey)] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
