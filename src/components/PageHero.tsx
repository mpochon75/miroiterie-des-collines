import Image from "next/image";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  alt,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative h-[52vh] min-h-[380px] max-h-[620px] flex items-end overflow-hidden bg-[var(--dark-grey)]">
      <div className="hero-zoom absolute inset-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 lg:px-10 pb-12 md:pb-16 text-white hero-text-shadow">
        {eyebrow && (
          <p className="text-[11px] tracking-[0.3em] uppercase text-[var(--accent-gold)] font-semibold mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl md:text-6xl font-normal leading-[1.08] max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm md:text-base text-white/90 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
