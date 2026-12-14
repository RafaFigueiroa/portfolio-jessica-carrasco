import Image from "next/image";
import type { Language } from "../copy";
import { copy } from "../copy";
import { galleryItems } from "../gallery-data";

function safeBookUrl(value?: string) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export default function BooksSection({ language }: { language: Language }) {
  const text = copy[language];
  const books = galleryItems.filter((item) => item.kind === "book");

  return <section id="books" className="books-section scroll-mt-20 px-[clamp(24px,6vw,100px)] py-[clamp(76px,10vw,132px)]">
    <div className="books-section__inner mx-auto max-w-[1360px]">
      <header className="max-w-2xl">
        <h2 className="text-[clamp(48px,7vw,94px)] font-normal leading-[.96] tracking-[-.055em]">{text.booksTitle}</h2>
        {text.booksBody.trim() && <p className="mt-5 text-base leading-[1.85]">{text.booksBody}</p>}
      </header>
      {books.length ? <div className="books-section__grid mt-10">
        {books.map((book) => {
          const link = safeBookUrl(book.link);
          return <article key={book.id} className="books-section__card">
            <div className="books-section__cover">
              <Image src={book.src} alt={book.title[language]} fill sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 25vw" className="object-cover" />
            </div>
            <div className="books-section__copy">
              {book.title[language].trim() && <h3>{book.title[language]}</h3>}
              {book.description?.[language]?.trim() && <p>{book.description[language]}</p>}
              {link && <a href={link} target="_blank" rel="noreferrer">{text.booksLink} ↗</a>}
            </div>
          </article>;
        })}
      </div> : <p className="books-section__empty mt-6">{text.booksEmpty}</p>}
    </div>
  </section>;
}
