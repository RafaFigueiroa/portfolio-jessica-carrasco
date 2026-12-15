import type { Language } from "../copy";
import { copy } from "../copy";
import WritingTitle from "./writing-title";
import { phoneHref } from "./contact-details";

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
  const socials = [
    { label: text.contactInstagram, url: safeSocialUrl(text.instagramUrl) },
    { label: text.contactFacebook, url: safeSocialUrl(text.facebookUrl) },
  ];

  return <section id="contact" className="contact-section scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <div className="mx-auto grid max-w-[1360px] grid-cols-[.75fr_1fr] items-start gap-10 max-md:grid-cols-1">
      <div><WritingTitle className="text-[clamp(48px,7vw,94px)] font-normal leading-[.96] tracking-[-.055em] text-[#4a1738]">{text.contactSectionTitle}</WritingTitle><p className="mt-6 max-w-lg text-base leading-[1.85] text-[#665565]">{text.contactSectionDescription}</p>
        <div className="mt-10"><h3 className="text-xs font-semibold uppercase tracking-[.12em] text-[#4a1738]">{text.contactSocialTitle}</h3><ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#665565]">{socials.map(({ label, url }) => <li key={label}>{url ? <a className="underline decoration-[#9d7f96] underline-offset-4 hover:text-[#55052d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={url} target="_blank" rel="noreferrer">{label} ↗</a> : <span aria-label={`${label}: ${text.contactSocialNotConfigured}`}>{label} <span className="text-xs text-[#887a89]">({text.contactSocialNotConfigured})</span></span>}</li>)}</ul></div>
      </div>
      <div className="rounded-2xl border border-[#4a173822] bg-white/55 p-[clamp(20px,4vw,38px)]">
        <h3 className="text-xs font-semibold uppercase tracking-[.12em] text-[#4a1738]">{text.contactPhoneLabel}</h3>
        <p className="mt-4 break-words text-xl text-[#665565]">{phoneHref(text.contactPhoneSetting) ? <a className="underline underline-offset-4 hover:text-[#55052d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={phoneHref(text.contactPhoneSetting)}>{text.contactPhoneSetting.trim()}</a> : text.contactPhoneSetting.trim() || text.contactPhoneNotConfigured}</p>
      </div>
    </div>
  </section>;
}
