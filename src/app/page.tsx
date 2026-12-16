import Image from "next/image";
import Link from "next/link";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import Reveal from "@/components/Reveal";
import SlideshowFade from "@/components/SlideshowFade";
import Reviews from "@/components/Reviews";
import FaqSection from "@/components/FaqSection";
import { COMPANY, PRESTATIONS } from "@/data/site-data";

const HOME_FAQS = [
  {
    question: "Dans quelle zone géographique intervenez-vous ?",
    answer:
      "Notre atelier est situé au 335 rue Pierre Charignon à Génissieux (26750). Nous intervenons dans toute la Drôme des Collines (Romans-sur-Isère, Bourg-de-Péage, Peyrins, Mours-Saint-Eusèbe, Saint-Paul-lès-Romans), ainsi que sur Valence, Tain-l'Hermitage, Tournon-sur-Rhône, le Nord-Drôme et l'Ardèche limitrophe.",
  },
  {
    question: "Réalisez-vous des devis gratuits et des prises de cotes à domicile ?",
    answer:
      "Oui, nous nous déplaçons pour étudier votre projet, prendre les mesures exactes sur place et vous établir un devis gratuit et détaillé, que vous soyez particulier, professionnel ou collectivité.",
  },
  {
    question: "Intervenez-vous en urgence pour le remplacement de vitres cassées ?",
    answer:
      "Oui, l'activité principale de la Miroiterie des Collines inclut la fourniture et la pose en remplacement de casse de tout type de produits verriers : simple vitrage, double vitrage, vitrines de commerces et baies vitrées grand format.",
  },
  {
    question: "Vos verrières, parois de douche et garde-corps sont-ils fabriqués sur mesure ?",
    answer:
      "Absolument. Tous nos ouvrages en verre (verrières style atelier, parois de douche, crédences laquées, garde-corps, dalles de sol, miroirs et portes coulissantes) sont conçus sur mesure dans notre atelier à Génissieux.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero plein écran inspiré de Balmes */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-[var(--dark-grey)]">
        <div className="hero-zoom absolute inset-0">
          <Image
            src="/images/catalogue/verrieres/verriere-03.jpg"
            alt="Verrière intérieure style atelier réalisée sur mesure"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-10 pb-16 md:pb-24 pt-32 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 text-white hero-text-shadow">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[var(--accent-gold)] font-semibold mb-4">
              Génissieux · Romans-sur-Isère · Drôme des Collines
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-normal leading-[1.06]">
              Miroiterie &amp; Vitrerie
              <br />
              <span className="italic text-[var(--accent-gold)]">sur mesure</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm md:text-base text-white/90 leading-relaxed">
              Fabrication en atelier et pose de verrières style atelier, parois de douche,
              garde-corps en verre, crédences laquées, dalles de sol et remplacement de casse.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/catalogue" className="btn-primary">
                Explorer le catalogue photos
              </Link>
              <Link href="/contact" className="btn-secondary on-dark">
                Demander un devis gratuit
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 flex-col items-end space-y-3 text-right">
            {[
              { href: "/verrieres", label: "Verrières atelier" },
              { href: "/parois-de-douche", label: "Parois de douche" },
              { href: "/garde-corps", label: "Garde-corps verre" },
              { href: "/credences", label: "Crédences laquées" },
              { href: "/depannage-vitrerie", label: "Dépannage vitrerie" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-serif text-2xl xl:text-3xl text-white/90 hover:text-[var(--accent-gold)] border-b border-white/40 hover:border-[var(--accent-gold)] pb-1.5 transition-all hover:-translate-x-1.5"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bandeau chiffres clés */}
      <section className="bg-[var(--dark-cream)]/45 border-y border-[var(--dark-cream)] py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 text-center">
          {[
            { v: "100%", l: "Fabrication sur mesure" },
            { v: "68+", l: "Réalisations en catalogue" },
            { v: "5/5", l: "Satisfaction clients Google" },
            { v: "26 / 07", l: "Drôme & Ardèche" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 90} y={16} className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl text-[var(--dark-grey)] leading-none">
                {s.v}
              </span>
              <span className="mt-3 text-[11px] tracking-[0.22em] uppercase text-[var(--light-grey)] font-medium">
                {s.l}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Présentation de l'entreprise & de Frédéric Pochon */}
      <Section className="bg-[var(--light-cream)]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6" y={28}>
            <SlideshowFade
              aspect="aspect-[4/3]"
              intervalMs={4200}
              slides={[
                { src: "/images/catalogue/verrieres/verriere-01.jpg", alt: "Verrière intérieure sur mesure" },
                { src: "/images/catalogue/garde-corps/garde-corps-01.jpg", alt: "Garde-corps en verre sans cadre" },
                { src: "/images/catalogue/parois-douche/paroi-02.jpg", alt: "Paroi de douche verrière atelier" },
                { src: "/images/catalogue/credences/credence-01.jpg", alt: "Crédence de cuisine en verre laqué" },
              ]}
            />
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120} x={20}>
            <Eyebrow>Artisan vitrier-miroitier à Génissieux</Eyebrow>
            <SectionTitle>Votre projet en verre, pensé et façonné sur mesure</SectionTitle>
            <Hairline />
            <div className="space-y-4 text-[var(--dark-grey)] leading-relaxed">
              <p>
                La <strong>Miroiterie des Collines</strong> vous accompagne dans tous vos
                travaux de miroiterie et de vitrerie, en neuf comme en rénovation.
                Particuliers, professionnels et collectivités locales bénéficient d’une offre
                complète de produits verriers conçus sur mesure dans notre atelier.
              </p>
              <p>
                <strong>Frédéric Pochon</strong>, gérant de l’entreprise, fort de ses années
                d’expérience dans le travail du verre, vous conseille personnellement à chaque
                étape — de la prise de cotes jusqu’à la pose finale.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/a-propos" className="en-savoir-plus">
                Découvrir l’atelier
              </Link>
              <Link href="/contact" className="btn-secondary">
                Prendre rendez-vous
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Nos 6 pôles de savoir-faire */}
      <Section className="bg-white border-y border-[var(--dark-cream)]">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Eyebrow>Nos prestations</Eyebrow>
            <SectionTitle>Un savoir-faire complet autour du verre</SectionTitle>
            <div className="flex justify-center">
              <Hairline />
            </div>
            <p className="text-sm md:text-base text-[var(--light-grey)] leading-relaxed">
              Chaque ouvrage est découpé, façonné et posé avec précision pour sublimer vos
              espaces tout en garantissant sécurité et durabilité.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRESTATIONS.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 70}>
              <Link
                href={item.href}
                className="group block h-full bg-[var(--light-cream)] border border-[var(--dark-cream)] hover:border-[var(--forest-green)] transition-colors overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--dark-cream)]">
                  <Image
                    src={item.heroImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="eyebrow mb-2">{item.eyebrow}</p>
                  <h3 className="font-serif text-2xl text-[var(--dark-grey)] group-hover:text-[var(--forest-green)] transition-colors mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--light-grey)] leading-relaxed mb-5">
                    {item.summary}
                  </p>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--forest-green)] inline-flex items-center gap-2">
                    Voir les détails &amp; photos →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Mise en avant du Catalogue Photos */}
      <Section className="bg-[var(--dark-grey)] text-[var(--light-cream)]">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[var(--accent-gold)] font-semibold mb-4">
              Catalogue de réalisations
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
              Plus de 68 réalisations posées en Drôme des Collines
            </h2>
            <span className="inline-block w-14 h-px bg-[var(--accent-gold)] my-6" />
            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-8">
              Parcourez notre photothèque classée par type d’ouvrage : verrières atelier,
              garde-corps de piscine et mezzanine, parois de douche à l’italienne, crédences
              laquées, dalles de sol LED, escaliers en verre et miroirs sur mesure.
            </p>
            <Link href="/catalogue" className="btn-secondary on-dark">
              Ouvrir le catalogue complet
            </Link>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { src: "/images/catalogue/verrieres/verriere-02.jpg", alt: "Verrière salle de bains" },
              { src: "/images/catalogue/garde-corps/garde-corps-02.jpg", alt: "Garde-corps piscine" },
              { src: "/images/catalogue/parois-douche/paroi-02.jpg", alt: "Paroi de douche atelier" },
              { src: "/images/catalogue/credences/credence-01.jpg", alt: "Crédence verre laqué" },
              { src: "/images/catalogue/dalles-sol/dalle-01.jpg", alt: "Dalle de sol rétroéclairée LED" },
              { src: "/images/catalogue/divers/divers-01.jpg", alt: "Escalier marches en verre" },
            ].map((img, i) => (
              <Reveal key={img.src} delay={i * 60}>
                <Link
                  href="/catalogue"
                  className="group relative aspect-square block overflow-hidden bg-black/30"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Avis Google */}
      <Reviews />

      {/* FAQ SEO / IA */}
      <FaqSection items={HOME_FAQS} />

      {/* CTA final */}
      <section className="bg-[var(--forest-green)] text-white py-16 md:py-20">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[var(--accent-gold)] font-semibold mb-2">
              Devis gratuit &amp; conseils personnalisés
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Un projet sur mesure ou un vitrage à remplacer ?
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="btn-secondary on-dark"
            >
              Appeler le {COMPANY.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-[var(--dark-grey)] hover:bg-[var(--dark-grey)] hover:text-white text-xs font-semibold tracking-[0.16em] uppercase px-6 py-3.5 transition-colors"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
