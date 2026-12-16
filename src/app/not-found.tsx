import Link from "next/link";
import { Section, Eyebrow, SectionTitle } from "@/components/Section";

export default function NotFound() {
  return (
    <Section className="pt-36 text-center">
      <Eyebrow>Erreur 404</Eyebrow>
      <SectionTitle>Page introuvable</SectionTitle>
      <p className="mt-4 text-sm text-[var(--light-grey)] max-w-md mx-auto">
        La page que vous recherchez n’existe pas ou a été déplacée.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/" className="btn-primary">
          Retour à l’accueil
        </Link>
        <Link href="/catalogue" className="btn-secondary">
          Voir le catalogue
        </Link>
      </div>
    </Section>
  );
}
