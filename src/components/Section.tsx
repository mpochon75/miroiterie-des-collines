import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-[1280px] px-5 lg:px-10">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow mb-4 ${className}`}>{children}</p>;
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-serif text-3xl md:text-5xl font-normal leading-[1.12] tracking-tight text-[var(--dark-grey)] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Hairline({ className = "" }: { className?: string }) {
  return <span className={`hairline my-6 ${className}`} aria-hidden="true" />;
}
