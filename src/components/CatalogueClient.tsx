"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import Reveal from "@/components/Reveal";
import categoriesData from "@/data/catalogue-photos.json";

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

interface FlatPhoto {
  src: string;
  alt: string;
  categoryLabel: string;
  categoryId: string;
  indexInCategory: number;
}

const CATEGORIES = categoriesData as CatalogueCategory[];
const TOTAL_PHOTOS = CATEGORIES.reduce((sum, c) => sum + c.photos.length, 0);
const PAGE_SIZE = 24;

export default function CatalogueClient({ initialCategory = "all" }: { initialCategory?: string }) {
  const [activeTab, setActiveTab] = useState<string>(initialCategory);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeTab) ?? null,
    [activeTab]
  );

  const allPhotos: FlatPhoto[] = useMemo(() => {
    if (activeTab === "all") {
      return CATEGORIES.flatMap((cat) =>
        cat.photos.map((p, idx) => ({
          src: p.src,
          alt: p.alt,
          categoryLabel: cat.label,
          categoryId: cat.id,
          indexInCategory: idx + 1,
        }))
      );
    }
    if (!activeCategory) return [];
    return activeCategory.photos.map((p, idx) => ({
      src: p.src,
      alt: p.alt,
      categoryLabel: activeCategory.label,
      categoryId: activeCategory.id,
      indexInCategory: idx + 1,
    }));
  }, [activeTab, activeCategory]);

  const displayedPhotos = useMemo(() => {
    if (activeTab === "all") {
      return allPhotos.slice(0, visibleCount);
    }
    return allPhotos;
  }, [activeTab, allPhotos, visibleCount]);

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setVisibleCount(PAGE_SIZE);
    setSelectedIndex(null);
  };

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev > 0 ? prev - 1 : allPhotos.length - 1;
    });
  }, [allPhotos.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev < allPhotos.length - 1 ? prev + 1 : 0;
    });
  }, [allPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  const selectedPhoto = selectedIndex !== null ? allPhotos[selectedIndex] ?? null : null;

  return (
    <>
      <PageHero
        eyebrow="Catalogue de réalisations"
        title="Nos ouvrages en verre en images"
        subtitle={`${TOTAL_PHOTOS} réalisations posées en Drôme des Collines : verrières, garde-corps, parois de douche, crédences, dalles de sol et miroirs.`}
        image="/images/catalogue/garde-corps/garde-corps-02.jpg"
        alt="Garde-corps en verre sans cadre autour d'une piscine"
      />

      <Section className="bg-[var(--light-cream)]">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Eyebrow>Photothèque</Eyebrow>
            <SectionTitle>Filtrer par type d’ouvrage</SectionTitle>
            <div className="flex justify-center">
              <Hairline />
            </div>
            <p className="text-sm text-[var(--light-grey)] leading-relaxed">
              Cliquez sur une réalisation pour l’afficher en plein écran et parcourir le catalogue.
            </p>
          </div>
        </Reveal>

        {/* Onglets de filtres */}
        <div className="bg-white border border-[var(--dark-cream)] p-4 md:p-6 mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectTab("all")}
              className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-all font-semibold ${
                activeTab === "all"
                  ? "bg-[var(--forest-green)] text-white shadow-xs"
                  : "bg-[var(--light-cream)] text-[var(--dark-grey)] border border-[var(--dark-cream)] hover:border-[var(--forest-green)]"
              }`}
            >
              Tout voir ({TOTAL_PHOTOS})
            </button>
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectTab(cat.id)}
                  className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-all font-semibold ${
                    isActive
                      ? "bg-[var(--forest-green)] text-white shadow-xs"
                      : "bg-[var(--light-cream)] text-[var(--dark-grey)] border border-[var(--dark-cream)] hover:border-[var(--forest-green)]"
                  }`}
                >
                  {cat.label}{" "}
                  <span className={isActive ? "text-white/80" : "text-[var(--light-grey)]"}>
                    ({cat.photos.length})
                  </span>
                </button>
              );
            })}
          </div>

          {activeCategory && (
            <p className="text-center text-xs md:text-sm text-[var(--light-grey)] mt-4 pt-4 border-t border-[var(--dark-cream)]">
              {activeCategory.subtitle}
            </p>
          )}
        </div>

        {/* Grille photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedPhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden bg-[var(--dark-cream)] border border-[var(--dark-cream)] text-left focus:outline-none focus:ring-2 focus:ring-[var(--forest-green)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] font-semibold">
                  {photo.categoryLabel}
                </span>
                <span className="text-xs mt-1 line-clamp-2 text-white/95">{photo.alt}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Pagination "Afficher plus" quand Tout voir est actif */}
        {activeTab === "all" && visibleCount < allPhotos.length && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="btn-secondary"
            >
              Afficher plus de photos ({allPhotos.length - visibleCount} restantes)
            </button>
          </div>
        )}

        {/* CTA bas de catalogue */}
        <div className="mt-16 bg-white border border-[var(--dark-cream)] p-8 md:p-12 text-center">
          <Eyebrow>Un projet similaire ?</Eyebrow>
          <h3 className="font-serif text-3xl text-[var(--dark-grey)] mb-3">
            Demandez votre devis sur mesure
          </h3>
          <p className="text-sm text-[var(--light-grey)] max-w-xl mx-auto mb-6">
            Indiquez-nous vos dimensions approximatives ou le type de réalisation souhaité :
            Frédéric Pochon vous répond rapidement.
          </p>
          <Link href="/contact" className="btn-primary">
            Demander un devis gratuit
          </Link>
        </div>
      </Section>

      {/* Lightbox plein écran */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu de la réalisation"
        >
          <div className="flex items-center justify-between text-white">
            <div className="text-xs tracking-[0.18em] uppercase text-white/80">
              <span className="text-[var(--accent-gold)] font-semibold">
                {selectedPhoto.categoryLabel}
              </span>{" "}
              · {selectedIndex + 1} / {allPhotos.length}
            </div>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fermer l'aperçu"
              className="text-white/80 hover:text-white p-2 text-xs tracking-[0.2em] uppercase inline-flex items-center gap-2"
            >
              Fermer ✕
            </button>
          </div>

          <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Photo précédente"
              className="absolute left-2 md:left-4 z-10 bg-black/50 hover:bg-black/80 text-white w-11 h-11 flex items-center justify-center rounded-full transition-colors"
            >
              ←
            </button>

            <div className="relative w-full h-full max-w-5xl max-h-[75vh]">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Photo suivante"
              className="absolute right-2 md:right-4 z-10 bg-black/50 hover:bg-black/80 text-white w-11 h-11 flex items-center justify-center rounded-full transition-colors"
            >
              →
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white max-w-5xl w-full mx-auto">
            <p className="text-sm text-white/90 text-center sm:text-left">{selectedPhoto.alt}</p>
            <Link
              href={`/contact?projet=${encodeURIComponent(selectedPhoto.categoryLabel)}`}
              className="shrink-0 bg-[var(--accent-gold)] text-[var(--dark-grey)] text-[11px] font-semibold tracking-[0.16em] uppercase px-5 py-2.5 hover:bg-white transition-colors"
            >
              Devis pour ce projet
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
