import type { Language } from "../copy";
import { copy } from "../copy";
import { phoneHref } from "./contact-details";

function safeSocialUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export default function PortfolioFooter({ language }: { language: Language }) {
  const text = copy[language];
  const socials = [
    { label: text.contactInstagram, url: safeSocialUrl(text.instagramUrl) },
    { label: text.contactFacebook, url: safeSocialUrl(text.facebookUrl) },
  ];
  const links = [
    { label: text.about, href: "#about" },
    { label: text.gallery, href: "#gallery" },
    { label: text.studentArtworkNav, href: "#student-artwork" },
    { label: text.paintNightNav, href: "#paint-night" },
    { label: text.poemsNav, href: "#poems" },
    { label: text.contact, href: "#contact" },
  ];
  return <footer className="bg-[#55052d] px-[clamp(24px,6vw,100px)] py-12 text-[11px] text-[#eee3f4]">
    <div className="mx-auto grid max-w-[1360px] grid-cols-4 gap-10 max-md:grid-cols-2 max-sm:grid-cols-1">
      <a className="text-[clamp(22px,3vw,40px)] tracking-[-.045em]" href="#home">Jessica Carrasco<span className="mt-3 block text-[11px] tracking-normal text-[#ccb6d6]">{text.footerRole}</span></a>
      <nav aria-label={text.footerNavigation}><h2 className="mb-3 font-semibold uppercase tracking-[.12em]">{text.footerNavigation}</h2><ul className="grid gap-2">{links.map((link) => <li key={link.href}><a className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3" href={link.href}>{link.label}</a></li>)}</ul></nav>
      <div><h2 className="mb-3 font-semibold uppercase tracking-[.12em]">{text.contactTitle}</h2>{phoneHref(text.contactPhoneSetting) ? <a className="underline underline-offset-4" href={phoneHref(text.contactPhoneSetting)}>{text.contactPhoneSetting.trim()}</a> : <p>{text.contactPhoneSetting.trim() || text.contactPhoneNotConfigured}</p>}<p className="mt-2">Chile · Canada</p></div>
      <div><h2 className="mb-3 font-semibold uppercase tracking-[.12em]">{text.contactSocialTitle}</h2><ul className="grid gap-2">{socials.map(({ label, url }) => <li key={label}>{url ? <a className="underline underline-offset-4" href={url} target="_blank" rel="noreferrer">{label} ↗</a> : <span>{label} · {text.contactSocialNotConfigured}</span>}</li>)}</ul></div>
    </div>
    <div className="mx-auto mt-10 flex max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 text-[#ccb6d6]"><small>© {new Date().getFullYear()} Jessica Carrasco. {text.copyright}</small><a href="#home" className="font-medium text-white underline-offset-4 hover:underline">{text.backToTop} ↑</a></div>
  </footer>;
}
