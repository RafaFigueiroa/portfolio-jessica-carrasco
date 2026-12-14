import type { Language } from "../copy";
import { copy } from "../copy";
import { poems } from "../poem-data";

export default function PoemsSection({ language }: { language: Language }) {
  const text = copy[language];
  const visiblePoems = poems.filter((poem) => poem.title[language].trim() || poem.body[language].trim());

  return <section id="poems" className="poems-section scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <div className="poems-section__inner mx-auto max-w-[1360px]">
      <h2 className="text-[clamp(48px,7vw,94px)] font-normal leading-[.96] tracking-[-.055em]">{text.poemsTitle}</h2>
      {visiblePoems.length ? <div className="poems-section__list mt-10">
        {visiblePoems.map((poem) => <article key={poem.id} className="poems-section__poem">
          {poem.title[language].trim() && <h3>{poem.title[language]}</h3>}
          {poem.body[language].trim() && <p>{poem.body[language]}</p>}
        </article>)}
      </div> : <p className="poems-section__empty mt-6">{text.poemsEmpty}</p>}
    </div>
  </section>;
}
