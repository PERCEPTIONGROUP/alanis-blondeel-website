"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getWork } from "@/content/works";
import { siteMeta } from "@/content/site";

export default function ContactForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const params = useSearchParams();
  const workSlug = params.get("work");
  const work = workSlug ? getWork(workSlug) : undefined;

  const defaultMessage = work
    ? locale === "nl"
      ? `Hallo Alanis,\n\nIk heb interesse in "${work.title.nl}" (${work.dimensions}). Kun je me meer vertellen?\n\n`
      : `Hi Alanis,\n\nI'm interested in "${work.title.en}" (${work.dimensions}). Could you tell me more?\n\n`
    : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(defaultMessage);

  const subject = work
    ? `${locale === "nl" ? "Interesse in" : "Interest in"} ${work.title[locale]}`
    : locale === "nl"
      ? "Bericht via website"
      : "Message via website";

  const mailto = `mailto:${siteMeta.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(`${message}\n\n${name}${email ? ` (${email})` : ""}`)}`;

  const field =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-ink outline-none transition-colors focus:border-ink placeholder:text-ink-soft/50";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto;
      }}
      className="max-w-xl"
    >
      {work && (
        <p className="mb-8 inline-block rounded-full bg-canvas-2 px-4 py-2 text-sm">
          {dict.common.selectedWork}: <span className="font-medium">{work.title[locale]}</span>
        </p>
      )}

      <label className="block">
        <span className="eyebrow text-ink-soft">{dict.contact.nameLabel}</span>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field}
        />
      </label>

      <label className="mt-8 block">
        <span className="eyebrow text-ink-soft">{dict.contact.emailLabel}</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field}
        />
      </label>

      <label className="mt-8 block">
        <span className="eyebrow text-ink-soft">{dict.contact.messageLabel}</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${field} resize-none`}
        />
      </label>

      <button
        type="submit"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm text-canvas transition-transform hover:-translate-y-0.5"
      >
        {dict.contact.send}
        <span aria-hidden>→</span>
      </button>

      <p className="mt-6 text-sm text-ink-soft">
        {dict.contact.or}:{" "}
        <a href={`mailto:${siteMeta.email}`} className="underline underline-offset-4 hover:text-ink">
          {siteMeta.email}
        </a>
      </p>
    </form>
  );
}
