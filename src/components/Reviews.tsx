import { GOOGLE_REVIEWS } from "@/data/site-data";
import { Section, Eyebrow, SectionTitle, Hairline } from "./Section";
import Reveal from "./Reveal";

function Stars() {
  return (
    <div className="flex items-center gap-0.5 text-[var(--accent-gold)]" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.377 2.454a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.376-2.454a1 1 0 00-1.176 0l-3.376 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.288-3.967z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <Section className="bg-[var(--dark-cream)]/45 border-y border-[var(--dark-cream)]">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Eyebrow>Avis Google vérifiés</Eyebrow>
          <SectionTitle>La satisfaction de nos clients</SectionTitle>
          <div className="flex justify-center">
            <Hairline />
          </div>
          <p className="text-sm text-[var(--light-grey)]">
            Particuliers, professionnels et collectivités en Drôme des Collines nous font confiance pour leurs ouvrages en verre sur mesure.
          </p>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {GOOGLE_REVIEWS.slice(0, 6).map((rev, idx) => (
          <Reveal key={rev.author} delay={idx * 70}>
            <article className="h-full bg-white p-7 border border-[var(--dark-cream)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Stars />
                  <span className="text-[11px] text-[var(--light-grey)]">{rev.date}</span>
                </div>
                <p className="text-sm text-[var(--dark-grey)] leading-relaxed italic">
                  «&nbsp;{rev.text}&nbsp;»
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[var(--dark-cream)] text-xs font-semibold tracking-[0.12em] uppercase text-[var(--forest-green)]">
                {rev.author}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
