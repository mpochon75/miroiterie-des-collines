"use client";

import { useState } from "react";
import { COMPANY } from "@/data/site-data";

const PROJET_OPTIONS = [
  "Verrière style atelier",
  "Paroi / porte de douche",
  "Garde-corps en verre",
  "Crédence de cuisine",
  "Dalle de sol en verre",
  "Remplacement de casse / Dépannage",
  "Miroir / Escalier / Autre projet",
];

export default function ContactForm({ defaultProjet = "" }: { defaultProjet?: string }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [localisation, setLocalisation] = useState("");
  const [projet, setProjet] = useState(defaultProjet || PROJET_OPTIONS[0]);
  const [source, setSource] = useState("Internet");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Devis] ${projet} — ${nom || "Nouvelle demande"}`);
    const body = encodeURIComponent(
      [
        `Nom : ${nom}`,
        `Email : ${email}`,
        `Téléphone : ${telephone}`,
        `Commune / Localisation : ${localisation}`,
        `Type de projet : ${projet}`,
        `Comment vous nous avez connu : ${source}`,
        "",
        "Description de la demande :",
        message,
      ].join("\n")
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto bg-white p-8 md:p-12 border border-[var(--dark-cream)]"
    >
      <h2 className="font-serif text-3xl text-[var(--dark-grey)] mb-2">
        Demander un devis gratuit
      </h2>
      <p className="text-sm text-[var(--light-grey)] mb-8">
        Décrivez votre projet ou votre besoin de remplacement de vitrage. Nous vous répondons rapidement.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        <label className="block">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Nom complet *
          </span>
          <input
            required
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Votre nom"
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Email *
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.fr"
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Téléphone *
          </span>
          <input
            required
            type="tel"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="06 00 00 00 00"
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Commune / Localisation *
          </span>
          <input
            required
            type="text"
            value={localisation}
            onChange={(e) => setLocalisation(e.target.value)}
            placeholder="Ex. Génissieux, Romans-sur-Isère..."
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Type de prestation
          </span>
          <select
            value={projet}
            onChange={(e) => setProjet(e.target.value)}
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm"
          >
            {PROJET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Comment nous avez-vous connu ?
          </span>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm"
          >
            <option value="Internet">Internet / Google</option>
            <option value="Recommandation">Recommandation / Bouche-à-oreille</option>
            <option value="Presse">Presse</option>
            <option value="Autre">Autre</option>
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="block text-[11px] tracking-[0.2em] uppercase text-[var(--forest-green)] font-semibold mb-2">
            Décrivez votre demande *
          </span>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Dimensions approximatives, type de verre souhaité, contexte (neuf, rénovation, casse)..."
            className="w-full border-b border-[var(--dark-cream)] focus:border-[var(--forest-green)] outline-none py-2.5 bg-transparent text-sm resize-y"
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button type="submit" className="btn-primary cursor-pointer">
          Envoyer ma demande de devis
        </button>
        {sent && (
          <p className="text-xs text-[var(--forest-green)] font-medium">
            Votre messagerie s’est ouverte avec votre demande pré-remplie. Vous pouvez aussi nous joindre au {COMPANY.phone}.
          </p>
        )}
      </div>
    </form>
  );
}
