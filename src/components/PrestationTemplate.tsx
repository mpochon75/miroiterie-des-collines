import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import Reveal from "@/components/Reveal";
import SlideshowFade from "@/components/SlideshowFade";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import categoriesData from "@/data/catalogue-photos.json";
import { COMPANY } from "@/data/site-data";

interface PhotoItem {
  src: string;
  alt: string;
}

interface CatalogueCategory {
  id: string;
  label: string;
  subtitle: string;
  photos: PhotoItem[];
}

export interface PrestationPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  introTitle: string;
  paragraphs: string[];
  highlights: { title: string; detail: string }[];
  categoryId: string;
  faqs: FaqItem[];
}

export default function PrestationTemplate({
  eyebrow,
  title,
  subtitle,
  heroImage,
  heroAlt,
  introTitle,
  paragraphs,
  highlights,
  categoryId,
  faqs,
}: PrestationPageProps) {
  const category = (categoriesData as CatalogueCategory[]).find((c) => c.id === categoryId);
  const photos = category?.photos ?? [];

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        image={heroImage}
        alt={heroAlt}
      />

      <Section className="bg-[var(--light-cream)]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <SlideshowFade
              aspect="aspect-[4/3]"
              intervalMs={4200}
              slides={photos.filter((p) => p.src !== heroImage).slice(0, 5)}
            />
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <Eyebrow>Sur mesure en atelier</Eyebrow>
            <SectionTitle>{introTitle}</SectionTitle>
            <Hairline />
            <div className="space-y-4 text-[var(--dark-grey)] leading-relaxed">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/contact?projet=${encodeURIComponent(title)}`} className="btn-primary">
                Demander un devis gratuit
              </Link>
              <a href={COMPANY.phoneHref} className="btn-secondary">
                {COMPANY.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Points forts techniques */}
      <Section className="bg-white border-y border-[var(--dark-cream)]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Eyebrow>Exigence &amp; finitions</Eyebrow>
          <SectionTitle>Les avantages de notre fabrication sur mesure</SectionTitle>
          <div className="flex justify-center">
            <Hairline />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 70}>
              <div className="h-full bg-[var(--light-cream)] border border-[var(--dark-cream)] p-7">
                <p className="font-serif text-2xl text-[var(--dark-grey)] mb-3">{h.title}</p>
                <p className="text-sm text-[var(--light-grey)] leading-relaxed">{h.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Aperçu galerie de la catégorie */}
      {photos.length > 0 && (
        <Section className="bg-[var(--light-cream)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <Eyebrow>Réalisations posées</Eyebrow>
              <SectionTitle>Galerie {category?.label}</SectionTitle>
            </div>
            <Link href="/catalogue" className="en-savoir-plus">
              Voir tout le catalogue
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {photos.slice(0, 6).map((photo, idx) => (
              <Reveal key={photo.src} delay={idx * 60}>
                <Link
                  href="/catalogue"
                  className="group relative aspect-[4/3] block overflow-hidden bg-[var(--dark-cream)] border border-[var(--dark-cream)]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <FaqSection items={faqs} />
    </>
  );
}
