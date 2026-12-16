"use client";

import Link from "next/link";
import { COMPANY } from "@/data/site-data";

export default function MobileActionBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white text-[var(--dark-grey)] border-t border-[var(--dark-cream)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-4 divide-x divide-[var(--dark-cream)]">
        <a
          href={COMPANY.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 hover:text-[var(--forest-green)]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <span className="text-[9px] tracking-[0.16em] uppercase mt-1">Atelier</span>
        </a>
        <a href={COMPANY.phoneHref} className="flex flex-col items-center justify-center py-2.5 hover:text-[var(--forest-green)]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          <span className="text-[9px] tracking-[0.16em] uppercase mt-1">Appeler</span>
        </a>
        <Link href="/catalogue" className="flex flex-col items-center justify-center py-2.5 hover:text-[var(--forest-green)]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
          <span className="text-[9px] tracking-[0.16em] uppercase mt-1">Photos</span>
        </Link>
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center py-2.5 bg-[var(--forest-green)] text-white font-semibold"
        >
          <span className="font-serif text-base leading-none">+</span>
          <span className="text-[9px] tracking-[0.16em] uppercase mt-1">Devis</span>
        </Link>
      </div>
    </div>
  );
}
