"use client";

import { FormEvent, useState } from "react";
import type { Language } from "../copy";
import { copy } from "../copy";
import WritingTitle from "./writing-title";

function safeSocialUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export default function ContactSection({ language }: { language: Language }) {
  const text = copy[language];
  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);
  const recipient = text.contactEmailSetting.trim();
  const socials = [
    { label: text.contactInstagram, url: safeSocialUrl(text.instagramUrl) },
    { label: text.contactFacebook, url: safeSocialUrl(text.facebookUrl) },
  ];

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recipient) {
      setFeedback(text.contactRecipientMissing);
      return;
    }
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    setSending(true);
    setFeedback(text.contactSending);
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, subject, message, website: String(data.get("website") ?? "") }) });
      const result = await response.json() as { code?: string };
      if (response.ok) { setFeedback(text.contactSent); form.reset(); }
      else setFeedback(result.code === "rate_limited" ? text.contactRateLimited : result.code === "unavailable" ? text.contactServiceUnavailable : result.code === "invalid" ? text.contactInvalid : text.contactSendError);
    } catch { setFeedback(text.contactSendError); }
    finally { setSending(false); }
  }

  return <section id="contact" className="contact-section scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <div className="mx-auto grid max-w-[1360px] grid-cols-[.75fr_1fr] items-start gap-10 max-md:grid-cols-1">
      <div><WritingTitle className="text-[clamp(48px,7vw,94px)] font-normal leading-[.96] tracking-[-.055em] text-[#4a1738]">{text.contactSectionTitle}</WritingTitle><p className="mt-6 max-w-lg text-base leading-[1.85] text-[#665565]">{text.contactSectionDescription}</p>
        <a className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#55052d] px-7 py-4 text-[10px] font-medium uppercase tracking-[.1em] text-white transition hover:bg-[#751c4b] hover:text-white active:bg-[#751c4b] active:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white" href="#contact-form">{text.contactSectionLink} <span aria-hidden="true">↗</span></a>
        <div className="mt-10"><h3 className="text-xs font-semibold uppercase tracking-[.12em] text-[#4a1738]">{text.contactSocialTitle}</h3><ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#665565]">{socials.map(({ label, url }) => <li key={label}>{url ? <a className="underline decoration-[#9d7f96] underline-offset-4 hover:text-[#55052d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={url} target="_blank" rel="noreferrer">{label} ↗</a> : <span aria-label={`${label}: ${text.contactSocialNotConfigured}`}>{label} <span className="text-xs text-[#887a89]">({text.contactSocialNotConfigured})</span></span>}</li>)}</ul></div>
      </div>
      <form id="contact-form" className="grid gap-4 rounded-2xl border border-[#4a173822] bg-white/55 p-[clamp(20px,4vw,38px)]" onSubmit={sendMessage}>
        <label className="contact-form__trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        {!recipient && <p className="rounded-lg bg-[#f5edf3] p-3 text-sm text-[#5b3450]" role="status">{text.contactRecipientMissing}</p>}
        <label className="grid gap-1.5 text-sm font-medium text-[#4a1738]">{text.contactNameLabel}<input className="rounded-lg border border-[#bca9bb] bg-white px-3 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-[#702751]" name="name" autoComplete="name" required maxLength={120} /></label>
        <label className="grid gap-1.5 text-sm font-medium text-[#4a1738]">{text.contactEmailLabel}<input className="rounded-lg border border-[#bca9bb] bg-white px-3 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-[#702751]" name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label className="grid gap-1.5 text-sm font-medium text-[#4a1738]">{text.contactSubjectLabel}<input className="rounded-lg border border-[#bca9bb] bg-white px-3 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-[#702751]" name="subject" required maxLength={160} /></label>
        <label className="grid gap-1.5 text-sm font-medium text-[#4a1738]">{text.contactMessageLabel}<textarea className="min-h-36 resize-y rounded-lg border border-[#bca9bb] bg-white px-3 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-[#702751]" name="message" required maxLength={8000} /></label>
        <button className="w-fit rounded-full bg-[#55052d] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#751c4b] hover:text-white active:bg-[#751c4b] active:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white disabled:cursor-not-allowed disabled:bg-[#55052d] disabled:text-white/80 disabled:opacity-100" type="submit" disabled={!recipient || sending}>{sending ? text.contactSending : text.contactSendLabel}</button>
        {feedback && <p role="status" aria-live="polite" className="text-sm text-[#5b3450]">{feedback}</p>}
      </form>
    </div>
  </section>;
}
