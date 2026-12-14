"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { copy, Language, SiteCopy } from "@/app/components/copy";
import { GalleryItem, galleryItems } from "@/app/components/gallery-data";
import { aboutPaintingIds, defaultAboutPaintings } from "@/app/components/about-paintings";
import { defaultHeroImage, heroImage as initialHeroImage } from "@/app/components/hero-image";
import { Poem, poems } from "@/app/components/poem-data";
import { GalleryColumns } from "@/app/components/portfolio/gallery-section";

const DRAFT_KEY = "jessica-portfolio-admin-draft-v2";
const languageLabels: Record<Language, string> = { en: "English", pt: "Português", es: "Español" };
const heroImageLabels: Record<Language, { heading: string; upload: string; help: string; current: string; recommendation: string; previewAlt: string; optimizing: string; success: string; limit: string; error: string; invalid: string }> = {
  en: { heading: "Hero background image", upload: "Upload replacement", help: "The image used behind the title at the top of the public site.", current: "Current image: 1536 × 1024 px (3:2).", recommendation: "Recommended source: about 2000 × 1333 px (3:2). The Hero uses cover: wide desktop screens crop a little vertically, while narrow mobile screens crop the sides. Keep faces and important details near the center. This is guidance, not a required size.", previewAlt: "Current Hero background preview", optimizing: "Optimizing Hero image…", success: "Hero image updated in this draft.", limit: "You can upload up to three new images per draft, including About photo replacements.", error: "Could not process this image. Choose another image and try again.", invalid: "Choose an image file." },
  pt: { heading: "Imagem de fundo do Hero", upload: "Enviar substituta", help: "Imagem exibida atrás do título no topo do site público.", current: "Imagem atual: 1536 × 1024 px (3:2).", recommendation: "Recomendação para o arquivo original: cerca de 2000 × 1333 px (3:2). O Hero usa cover: telas desktop largas cortam um pouco na vertical, enquanto celulares estreitos cortam as laterais. Mantenha rostos e detalhes importantes próximos ao centro. É uma sugestão, não um tamanho obrigatório.", previewAlt: "Prévia atual do fundo do Hero", optimizing: "Otimizando imagem do Hero…", success: "Imagem do Hero atualizada neste rascunho.", limit: "É possível enviar até três imagens novas por rascunho, incluindo substituições das fotos do About.", error: "Não foi possível processar esta imagem. Escolha outra e tente novamente.", invalid: "Escolha um arquivo de imagem." },
  es: { heading: "Imagen de fondo del Hero", upload: "Subir reemplazo", help: "Imagen que aparece detrás del título en la parte superior del sitio público.", current: "Imagen actual: 1536 × 1024 px (3:2).", recommendation: "Tamaño recomendado del archivo original: unos 2000 × 1333 px (3:2). El Hero usa cover: las pantallas desktop anchas recortan un poco en vertical y los móviles estrechos recortan los lados. Mantén rostros y detalles importantes cerca del centro. Es una sugerencia, no un tamaño obligatorio.", previewAlt: "Vista previa actual del fondo del Hero", optimizing: "Optimizando imagen del Hero…", success: "Imagen del Hero actualizada en este borrador.", limit: "Puedes subir hasta tres imágenes nuevas por borrador, incluidas las sustituciones de las fotos de About.", error: "No se pudo procesar esta imagen. Elige otra e inténtalo de nuevo.", invalid: "Elige un archivo de imagen." },
};
const fieldLabels: Record<keyof (typeof copy)["en"], string> = {
  languageName: "Language name", about: "About navigation", gallery: "Gallery navigation", contact: "Contact navigation", studentArtworkNav: "Student Artwork navigation", paintNightNav: "Paint Night navigation", booksNav: "Books navigation", poemsNav: "Poems navigation", visualArtist: "Artist role", intro: "Hero introduction", scroll: "Scroll prompt", galleryDescription: "Gallery description", viewGallery: "View gallery button", galleryArts: "Gallery Arts tab", galleryIllustrations: "Gallery Illustrations tab", close: "Close button", imagePrevious: "Previous image button", imageNext: "Next image button", aboutJessica: "Biography heading", paintings: "Painting images label", story: "Biography", studentTitle: "Student Artwork heading", studentDescription: "Student Artwork description", studentPlaceholder: "Empty Student Artwork placeholder", studentNote: "Student Artwork note", studentGridLabel: "Student Artwork image label", studentArtworkItemLabel: "Student Artwork item label", paintNightSectionTitle: "Paint Night section heading", paintNightSectionDescription: "Paint Night section description", paintNightSectionLink: "Paint Night section link", paintNightCaption: "Paint Night art caption", contactSectionTitle: "Contact section heading", contactSectionDescription: "Contact section description", contactSectionLink: "Contact section link", contactNameLabel: "Contact form name label", contactEmailLabel: "Contact form email label", contactSubjectLabel: "Contact form subject label", contactMessageLabel: "Contact form message label", contactSendLabel: "Contact form button", contactRecipientMissing: "Contact missing email notice", contactSendingNote: "Contact email app note", contactSocialTitle: "Social links heading", contactSocialNotConfigured: "Social not configured notice", contactEmailNotConfigured: "Contact email missing notice", contactInstagram: "Instagram label", contactFacebook: "Facebook label", contactEmailSetting: "Contact recipient email", instagramUrl: "Instagram URL", facebookUrl: "Facebook URL", footerNavigation: "Footer navigation label", copyright: "Copyright notice", waysToConnect: "Contact section label", create: "Contact heading", offerIntro: "Contact introduction", paintingsTitle: "Paintings title", paintingsBody: "Paintings description", paintingsLink: "Paintings link", paintNightTitle: "Paint Night title", paintNightBody: "Paint Night description", paintNightLink: "Paint Night link", booksTitle: "Books title", booksEmpty: "Empty books notice", booksBody: "Books description", booksLink: "Books link", poemsTitle: "Poems heading", poemsEmpty: "Empty poems notice", contactTitle: "Contact title", contactBody: "Contact description", contactLink: "Contact link", footerRole: "Footer role", backToTop: "Back to top", translate: "Language selector label",
};
const initialCopy = JSON.parse(JSON.stringify(copy)) as SiteCopy;
const initialGallery = JSON.parse(JSON.stringify(galleryItems)) as GalleryItem[];
const initialPoems = JSON.parse(JSON.stringify(poems)) as Poem[];
const galleryCategories = [
  { id: "about", label: "About", kind: null },
  { id: "paintings", label: "Paintings", kind: "art" },
  { id: "illustrations", label: "Illustrations", kind: "illustration" },
  { id: "students", label: "Student Artworks", kind: "student" },
  { id: "paint-nights", label: "Paint Nights", kind: "paint-night" },
  { id: "books", label: "Books", kind: "book" },
] as const;
type GalleryCategory = typeof galleryCategories[number]["id"];

type UploadDraft = { id: string; fileName: string; dataUrl: string };
type Draft = { copy: SiteCopy; gallery: GalleryItem[]; poems?: Poem[]; uploads: UploadDraft[]; aboutPaintings: string[]; heroImage?: string; heroUpload?: UploadDraft | null; studentAssetsSeeded?: boolean };

function InlineEdit({ value, onSave, multiline = false, className = "" }: { value: string; onSave: (value: string) => void; multiline?: boolean; className?: string }) {
  const [editing, setEditing] = useState(false);
  if (editing) {
    const props = { autoFocus: true, className: `w-full rounded-lg border border-[#a778b5] bg-white/90 p-2 text-inherit outline-none ${className}`, value, onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onSave(event.target.value), onBlur: () => setEditing(false), onKeyDown: (event: React.KeyboardEvent) => { if (event.key === "Escape") setEditing(false); if (event.key === "Enter" && !multiline) setEditing(false); }, maxLength: multiline ? 5000 : 500 };
    return multiline ? <textarea {...props} rows={4} /> : <input {...props} />;
  }
  return <button type="button" onClick={() => setEditing(true)} title="Click to edit" className={`group/edit inline-flex items-center gap-1.5 cursor-text rounded-sm text-left decoration-dotted underline-offset-4 hover:underline ${className}`}><span>{value || "Click to add text"}</span><svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3 shrink-0 opacity-50 group-hover/edit:opacity-100"><path d="M11.8 2.2a1.5 1.5 0 0 1 2.1 2.1l-8.7 8.7-3 .8.8-3zM9.9 4.1l2 2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></button>;
}

function isDraft(value: unknown): value is Draft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Partial<Draft>;
  return Boolean(draft.copy && draft.gallery && Array.isArray(draft.gallery) && Array.isArray(draft.uploads));
}

function mergeCopy(value: SiteCopy): SiteCopy {
  return Object.fromEntries((["en", "pt", "es"] as const).map((code) => {
    const legacy = value?.[code] as Record<string, unknown> | undefined;
    const migrated = Object.fromEntries(Object.keys(initialCopy[code]).map((key) => [
      key,
      typeof legacy?.[key] === "string" ? legacy[key] : initialCopy[code][key as keyof typeof initialCopy[typeof code]],
    ]));
    return [code, migrated];
  })) as SiteCopy;
}

function dataUrlToBase64(dataUrl: string) {
  return dataUrl.slice(dataUrl.indexOf(",") + 1);
}

async function compressImage(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser cannot process the selected image.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  for (const quality of [0.82, 0.72, 0.62, 0.52]) {
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality));
    if (blob && blob.size <= 850_000) {
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read the optimized image."));
        reader.onerror = () => reject(new Error("Could not read the optimized image."));
        reader.readAsDataURL(blob);
      });
    }
  }
  throw new Error("This image is too large after compression. Choose a smaller image.");
}

export default function AdminHome() {
  const [content, setContent] = useState<SiteCopy>(initialCopy);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>("about");
  const [poemList, setPoemList] = useState<Poem[]>(initialPoems);
  const [aboutPaintings, setAboutPaintings] = useState<string[]>(aboutPaintingIds);
  const [heroImage, setHeroImage] = useState(initialHeroImage);
  const [heroUpload, setHeroUpload] = useState<UploadDraft | null>(null);
  const [uploads, setUploads] = useState<UploadDraft[]>([]);
  const [language, setLanguage] = useState<Language>("en");
  const [section, setSection] = useState<"gallery" | "books" | "poems" | "text">("text");
  const [saved, setSaved] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [draftLoaded, setDraftLoaded] = useState(false);

  useEffect(() => {
    try {
      const rawDraft = localStorage.getItem(DRAFT_KEY);
      if (rawDraft) {
        const parsed: unknown = JSON.parse(rawDraft);
        if (isDraft(parsed)) {
          setContent(mergeCopy(parsed.copy));
          const existingIds = new Set(parsed.gallery.map((item) => item.id));
          const selectedAboutIds = parsed.aboutPaintings?.length === 3 ? parsed.aboutPaintings : aboutPaintingIds;
          const seededStudentItems = parsed.studentAssetsSeeded
            ? []
            : initialGallery.filter((item) => item.kind === "student" && !existingIds.has(item.id));
          setGallery([...parsed.gallery.map((item) => selectedAboutIds.includes(item.id) ? { ...item, kind: "about" as const } : item), ...seededStudentItems]);
          setPoemList(Array.isArray(parsed.poems) ? parsed.poems : initialPoems);
          setUploads(parsed.uploads);
          setAboutPaintings(parsed.aboutPaintings?.length === 3 ? parsed.aboutPaintings : aboutPaintingIds);
          setHeroImage(typeof parsed.heroImage === "string" ? parsed.heroImage : initialHeroImage);
          setHeroUpload(parsed.heroUpload ?? null);
        }
      }
    } catch {
      localStorage.removeItem(DRAFT_KEY);
    }
    setDraftLoaded(true);
  }, []);

  const keys = useMemo(() => Object.keys(fieldLabels) as (keyof typeof copy.en)[], []);
  const uploadsById = useMemo(() => new Map(uploads.map((upload) => [upload.id, upload])), [uploads]);
  const activeGalleryCategory = galleryCategories.find((category) => category.id === galleryCategory)!;
  const activeGalleryKind = activeGalleryCategory.kind;
  const activeGalleryItems = activeGalleryKind ? gallery.filter((item) => item.kind === activeGalleryKind) : [];
  const draft: Draft = { copy: content, gallery, poems: poemList, uploads, aboutPaintings, heroImage, heroUpload, studentAssetsSeeded: true };
  const heroImageUi = heroImageLabels[language];
  const heroPreviewSrc = heroUpload?.dataUrl ?? (heroImage.startsWith("pending:") ? defaultHeroImage : heroImage || defaultHeroImage);

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.assign("/admin");
  }

  function markChanged() {
    setSaved(false);
    setMessage("");
  }

  function updateField(key: keyof typeof copy.en, value: string) {
    setContent((current) => ({ ...current, [language]: { ...current[language], [key]: value } }));
    markChanged();
  }

  function updateContactSetting(key: "contactEmailSetting" | "instagramUrl" | "facebookUrl", value: string) {
    setContent((current) => Object.fromEntries((["en", "pt", "es"] as const).map((locale) => [locale, { ...current[locale], [key]: value }])) as SiteCopy);
    markChanged();
  }

  function updateTitle(id: string, value: string) {
    setGallery((current) => current.map((item) => item.id === id ? { ...item, title: { ...item.title, [language]: value } } : item));
    markChanged();
  }

  function updateDescription(id: string, value: string) {
    setGallery((current) => current.map((item) => item.id === id ? { ...item, description: { en: "", pt: "", es: "", ...item.description, [language]: value } } : item));
    markChanged();
  }

  function removeImage(id: string) {
    setGallery((current) => current.filter((item) => item.id !== id));
    setUploads((current) => current.filter((upload) => upload.id !== id));
    setAboutPaintings((current) => current.map((selected, index) => selected === id ? aboutPaintingIds[index] : selected));
    markChanged();
  }

  function moveImage(id: string, direction: -1 | 1, kindScope?: GalleryItem["kind"]) {
    setGallery((current) => {
      if (kindScope) {
        const scoped = current.filter((item) => item.kind === kindScope);
        const from = scoped.findIndex((item) => item.id === id);
        const to = from + direction;
        if (from < 0 || to < 0 || to >= scoped.length) return current;
        [scoped[from], scoped[to]] = [scoped[to], scoped[from]];
        let index = 0;
        return current.map((item) => item.kind === kindScope ? scoped[index++] : item);
      }
      const from = current.findIndex((item) => item.id === id);
      const to = from + direction;
      if (from < 0 || to < 0 || to >= current.length) return current;
      const reordered = [...current];
      [reordered[from], reordered[to]] = [reordered[to], reordered[from]];
      return reordered;
    });
    markChanged();
  }

  function updateBookLink(id: string, value: string) {
    setGallery((current) => current.map((item) => item.id === id ? { ...item, link: value } : item));
    markChanged();
  }

  function updatePoem(id: string, field: "title" | "body", value: string) {
    setPoemList((current) => current.map((poem) => poem.id === id ? { ...poem, [field]: { ...poem[field], [language]: value } } : poem));
    markChanged();
  }

  function addPoem() {
    const id = `poem-${crypto.randomUUID()}`;
    setPoemList((current) => [...current, { id, title: { en: "", pt: "", es: "" }, body: { en: "", pt: "", es: "" } }]);
    markChanged();
  }

  function removePoem(id: string) {
    setPoemList((current) => current.filter((poem) => poem.id !== id));
    markChanged();
  }

  function movePoem(id: string, direction: -1 | 1) {
    setPoemList((current) => {
      const from = current.findIndex((poem) => poem.id === id);
      const to = from + direction;
      if (from < 0 || to < 0 || to >= current.length) return current;
      const reordered = [...current];
      [reordered[from], reordered[to]] = [reordered[to], reordered[from]];
      return reordered;
    });
    markChanged();
  }

  async function addImages(event: ChangeEvent<HTMLInputElement>, aboutSlot?: number, kind: GalleryItem["kind"] = "art") {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    if (uploads.length + (heroUpload ? 1 : 0) + files.length > 3) {
      setMessage(heroImageUi.limit);
      return;
    }
    setUploading(true);
    setMessage("");
    try {
      const added: { item: GalleryItem; upload: UploadDraft }[] = [];
      for (const file of files) {
        if (!file.type.startsWith("image/")) throw new Error(`${file.name} is not an image.`);
        const id = `upload-${crypto.randomUUID()}`;
        const dataUrl = await compressImage(file);
        const title = file.name.replace(/\.[^.]+$/, "").slice(0, 120) || "Untitled";
        added.push({
          item: { id, kind, src: `pending:${id}`, title: { en: title, pt: title, es: title }, description: { en: "", pt: "", es: "" } },
          upload: { id, fileName: file.name, dataUrl },
        });
      }
      setGallery((current) => [...added.map(({ item }) => item), ...current]);
      setUploads((current) => [...current, ...added.map(({ upload }) => upload)]);
          if (aboutSlot !== undefined && added[0]) setAboutPaintings((current) => current.map((selected, slot) => slot === aboutSlot ? added[0].item.id : selected));
      markChanged();
      setMessage(`${added.length} image${added.length === 1 ? "" : "s"} compressed and added. Edit each title in all languages before publishing.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not process the selected images.");
    } finally {
      setUploading(false);
    }
  }

  async function addHeroImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage(heroImageUi.invalid);
      return;
    }
    if (uploads.length + 1 > 3) {
      setMessage(heroImageUi.limit);
      return;
    }
    setUploading(true);
    setMessage("");
    try {
      const id = "upload-" + crypto.randomUUID();
      const dataUrl = await compressImage(file);
      setHeroUpload({ id, fileName: file.name, dataUrl });
      setHeroImage("pending:" + id);
      markChanged();
      setMessage(heroImageUi.success);
    } catch {
      setMessage(heroImageUi.error);
    } finally {
      setUploading(false);
    }
  }

  function saveDraft() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    setSaved(true);
    setMessage("Draft saved in this browser.");
  }

  async function publish() {
    setPublishing(true);
    setMessage("");
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    try {
      const publishHeroPath = heroUpload
        ? "/assets/hero/" + heroUpload.id.slice("upload-".length) + ".webp"
        : heroImage;
      const publishPayload = {
        ...draft,
        uploads: uploads.map(({ id, fileName, dataUrl }) => ({ id, fileName, base64: dataUrlToBase64(dataUrl) })),
        heroUpload: heroUpload ? { id: heroUpload.id, fileName: heroUpload.fileName, base64: dataUrlToBase64(heroUpload.dataUrl) } : null,
      };
      const response = await fetch("/api/admin/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(publishPayload),
      });
      const result = await response.json() as { error?: string; commitUrl?: string };
      if (!response.ok) {
        setMessage(result.error ?? "Could not publish. Check the server configuration and try again.");
        return;
      }
      localStorage.removeItem(DRAFT_KEY);
      setHeroImage(publishHeroPath);
      setHeroUpload(null);
      setSaved(false);
      setMessage(result.commitUrl ? `Published. Commit: ${result.commitUrl}` : "Published to GitHub. Vercel will deploy the new commit.");
    } catch {
      setMessage("Could not reach the server. Your draft is still saved in this browser.");
    } finally {
      setPublishing(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f2f7] px-5 py-8 text-[#301b30] sm:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[#55052d20] pb-6">
          <div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#805b88]">Jessica Carrasco</p><h1 className="text-4xl font-normal tracking-[-.05em]">Content admin</h1></div>
          <button className="rounded-full border border-[#55052d35] px-4 py-2 text-xs font-semibold uppercase tracking-wide transition hover:bg-white" onClick={signOut}>Sign out</button>
        </header>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2" role="tablist" aria-label="Admin section">
            <button role="tab" aria-selected={section === "gallery"} className={`rounded-full px-4 py-2 text-xs font-semibold ${section === "gallery" ? "bg-[#55052d] text-white" : "bg-white text-[#55052d]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d]`} onClick={() => setSection("gallery")}>Gallery · {gallery.length}</button>
            <button role="tab" aria-selected={section === "books"} className={`rounded-full px-4 py-2 text-xs font-semibold ${section === "books" ? "bg-[#55052d] text-white" : "bg-white text-[#55052d]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d]`} onClick={() => setSection("books")}>Books · {gallery.filter((item) => item.kind === "book").length}</button>
            <button role="tab" aria-selected={section === "poems"} className={`rounded-full px-4 py-2 text-xs font-semibold ${section === "poems" ? "bg-[#55052d] text-white" : "bg-white text-[#55052d]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d]`} onClick={() => setSection("poems")}>Poems · {poemList.length}</button>
            <button role="tab" aria-selected={section === "text"} className={`rounded-full px-4 py-2 text-xs font-semibold ${section === "text" ? "bg-[#55052d] text-white" : "bg-white text-[#55052d]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d]`} onClick={() => setSection("text")}>Site text</button>
          </div>
          <div className="flex gap-3">
            <button className="rounded-full border border-[#55052d35] px-4 py-2 text-xs font-semibold uppercase tracking-wide hover:bg-white disabled:opacity-50" onClick={saveDraft} disabled={!draftLoaded || uploading}>Save draft</button>
            <button className="rounded-full bg-[#55052d] px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#711047] hover:text-white active:bg-[#711047] active:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d] disabled:cursor-wait disabled:bg-[#55052d] disabled:text-white/80 disabled:opacity-100" onClick={publish} disabled={publishing || uploading}>{publishing ? "Publishing…" : "Publish to GitHub"}</button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#716175]">Select the language whose image titles or site text you want to edit.</p>
          <div className="flex gap-2" role="tablist" aria-label="Content language">
            {(["en", "pt", "es"] as const).map((code) => <button key={code} role="tab" aria-selected={language === code} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${language === code ? "bg-[#e7d9eb] text-[#55052d]" : "bg-white text-[#634a69]"}`} onClick={() => setLanguage(code)}>{languageLabels[code]}</button>)}
          </div>
        </div>

        {message && <p className="mt-5 break-words rounded-xl bg-white px-4 py-3 text-sm" role="status">{message}</p>}
        {!draftLoaded && <p className="mt-5 text-sm text-[#716175]">Loading saved draft…</p>}

        {section === "gallery" ? <section className="mt-7">
          <div className="mb-5 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Gallery category">
            {galleryCategories.map((category) => {
              const count = category.id === "about" ? aboutPaintings.length : gallery.filter((item) => item.kind === category.kind).length;
              return <button key={category.id} id={`gallery-tab-${category.id}`} type="button" role="tab" data-gallery-category={category.id} aria-selected={galleryCategory === category.id} aria-controls="gallery-category-panel" tabIndex={galleryCategory === category.id ? 0 : -1} onClick={() => setGalleryCategory(category.id)} onKeyDown={(event) => {
                const current = galleryCategories.findIndex((entry) => entry.id === galleryCategory);
                const next = event.key === "ArrowRight" ? (current + 1) % galleryCategories.length : event.key === "ArrowLeft" ? (current - 1 + galleryCategories.length) % galleryCategories.length : event.key === "Home" ? 0 : event.key === "End" ? galleryCategories.length - 1 : -1;
                if (next >= 0) { event.preventDefault(); const target = galleryCategories[next]; setGalleryCategory(target.id); document.querySelector<HTMLButtonElement>(`[data-gallery-category="${target.id}"]`)?.focus(); }
              }} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d] ${galleryCategory === category.id ? "bg-[#55052d] text-white" : "bg-white text-[#55052d]"}`}>{category.label} · {count}</button>;
            })}
          </div>
          <div id="gallery-category-panel" role="tabpanel" aria-labelledby={`gallery-tab-${galleryCategory}`}>
          {activeGalleryCategory.id === "about" ? <div className="rounded-2xl border border-[#55052d18] bg-white p-5">
            <h2 className="text-lg font-medium text-[#55052d]">About Jessica photos</h2>
            <p className="mb-4 mt-1 text-xs text-[#716175]">Upload a replacement for each About photo. The original photos remain as the fallback.</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {aboutPaintings.map((selectedId, index) => {
                const fallback = defaultAboutPaintings[index];
                const selected = gallery.find((item) => item.id === selectedId);
                const previewSrc = uploadsById.get(selectedId)?.dataUrl ?? selected?.src ?? fallback.src;
                return <div key={index} className="block text-xs font-semibold text-[#634a69]">Photo {index + 1}
                  <div className="relative mt-2 aspect-[.9] overflow-hidden rounded-xl bg-[#f0eaf3]"><Image src={previewSrc} alt={selected?.title[language] ?? fallback.alt[language]} fill unoptimized className="object-cover" /></div>
                  <label className="mt-2 flex cursor-pointer items-center justify-center rounded-full border border-[#55052d55] px-3 py-2 text-xs font-semibold text-[#55052d] hover:bg-[#f4edf5]">Upload replacement<input className="sr-only" type="file" accept="image/*" onChange={(event)=>addImages(event,index,"about")} disabled={uploading}/></label>
                </div>;
              })}
            </div>
          </div> : <>
          <label className="mb-5 flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-[#bba7c5] bg-white px-5 py-8 text-center transition hover:border-[#55052d]">
            <span><strong className="block text-sm">{uploading ? "Optimizing images…" : `Add ${activeGalleryCategory.label.toLowerCase()}`}</strong><span className="mt-1 block text-xs text-[#716175]">Images are converted to WebP, resized to 2000 px, and compressed to about 850 KB max each. Publish up to three at a time.</span></span>
            <input className="sr-only" type="file" accept="image/*" multiple onChange={(event) => addImages(event, undefined, activeGalleryKind ?? "art")} disabled={uploading} />
          </label>
          {activeGalleryItems.length === 0 ? <div className="rounded-2xl bg-white p-10 text-center text-sm text-[#716175]">No images in this category.</div> :
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeGalleryItems.map((item, index) => {
                const upload = uploadsById.get(item.id);
                const imageSrc = upload?.dataUrl ?? item.src;
                return <article key={item.id} className="overflow-hidden rounded-2xl border border-[#55052d14] bg-white shadow-sm">
                  <div className="relative aspect-[1.2] bg-[#f0eaf3]">
                    <Image src={imageSrc} alt={item.title[language]} fill unoptimized className="object-cover" />
                    {upload && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-[#55052d]">New · WebP</span>}
                  </div>
                  <div className="p-4">
                    <label className="block text-xs font-semibold text-[#634a69]">Title · {languageLabels[language]}
                      <input className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm outline-none focus:border-[#55052d]" value={item.title[language]} onChange={(event) => updateTitle(item.id, event.target.value)} maxLength={160} />
                    </label>
                    <label className="mt-3 block text-xs font-semibold text-[#634a69]">Description · {languageLabels[language]}
                      <textarea className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm outline-none focus:border-[#55052d]" value={item.description?.[language]??""} onChange={(event)=>updateDescription(item.id,event.target.value)} maxLength={5000} rows={3}/>
                    </label>
                    {upload && <p className="mt-2 truncate text-[10px] text-[#716175]">{upload.fileName}</p>}
                    <div className="mt-4 flex gap-2"><button type="button" className="rounded-full border border-[#d8ccdf] px-3 py-1.5 text-[10px] font-semibold text-[#634a69] disabled:opacity-40" onClick={()=>moveImage(item.id,-1,activeGalleryKind ?? undefined)} disabled={index===0} aria-label={`Move ${item.title[language]} earlier`}>Move up ↑</button><button type="button" className="rounded-full border border-[#d8ccdf] px-3 py-1.5 text-[10px] font-semibold text-[#634a69] disabled:opacity-40" onClick={()=>moveImage(item.id,1,activeGalleryKind ?? undefined)} disabled={index===activeGalleryItems.length-1} aria-label={`Move ${item.title[language]} later`}>Move down ↓</button></div>
                    <button className="mt-4 rounded-full border border-red-200 px-3 py-1.5 text-[10px] font-semibold uppercase text-red-700 hover:bg-red-50" type="button" onClick={() => removeImage(item.id)}>Remove image</button>
                  </div>
                </article>;
              })}
            </div>}
          </>}
          </div>
        </section> : section === "books" ? <section className="mt-7 space-y-5">
          <div className="rounded-2xl border border-[#55052d18] bg-white p-5">
            <h2 className="text-lg font-medium text-[#55052d]">Books</h2>
            <p className="mt-1 text-xs text-[#716175]">Use real book covers and enter the title and description in each language. Links are optional.</p>
          </div>
          <label className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-[#bba7c5] bg-white px-5 py-7 text-center transition hover:border-[#55052d]">
            <span><strong className="block text-sm">{uploading ? "Optimizing images…" : "Add book covers"}</strong><span className="mt-1 block text-xs text-[#716175]">New covers use the existing image upload and three-image draft limit.</span></span>
            <input className="sr-only" type="file" accept="image/*" multiple onChange={(event) => addImages(event, undefined, "book")} disabled={uploading} />
          </label>
          {gallery.filter((item) => item.kind === "book").length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.filter((item) => item.kind === "book").map((book, index, books) => {
              const upload = uploadsById.get(book.id);
              return <article key={book.id} className="overflow-hidden rounded-2xl border border-[#55052d14] bg-white shadow-sm">
                <div className="relative aspect-[.76] bg-[#f0eaf3]"><Image src={upload?.dataUrl ?? book.src} alt={book.title[language]} fill unoptimized className="object-cover" /></div>
                <div className="grid gap-3 p-4">
                  <label className="block text-xs font-semibold text-[#634a69]">Title · {languageLabels[language]}<input className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm outline-none focus:border-[#55052d]" value={book.title[language]} onChange={(event) => updateTitle(book.id, event.target.value)} maxLength={160} /></label>
                  <label className="block text-xs font-semibold text-[#634a69]">Description · {languageLabels[language]}<textarea className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm outline-none focus:border-[#55052d]" value={book.description?.[language] ?? ""} onChange={(event) => updateDescription(book.id, event.target.value)} maxLength={5000} rows={4} /></label>
                  <label className="block text-xs font-semibold text-[#634a69]">Optional link<input type="url" className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#55052d]" value={book.link ?? ""} onChange={(event) => updateBookLink(book.id, event.target.value)} placeholder="https://…" maxLength={2000} /></label>
                  <div className="flex flex-wrap gap-2"><button type="button" className="rounded-full border border-[#d8ccdf] px-3 py-1.5 text-[10px] font-semibold text-[#634a69] disabled:opacity-40" onClick={() => moveImage(book.id, -1, "book")} disabled={index === 0} aria-label={`Move ${book.title[language] || "book"} earlier`}>Move up ↑</button><button type="button" className="rounded-full border border-[#d8ccdf] px-3 py-1.5 text-[10px] font-semibold text-[#634a69] disabled:opacity-40" onClick={() => moveImage(book.id, 1, "book")} disabled={index === books.length - 1} aria-label={`Move ${book.title[language] || "book"} later`}>Move down ↓</button><button type="button" className="rounded-full border border-red-200 px-3 py-1.5 text-[10px] font-semibold uppercase text-red-700 hover:bg-red-50" onClick={() => removeImage(book.id)}>Remove book</button></div>
                </div>
              </article>;
            })}
          </div> : <p className="rounded-2xl bg-white p-8 text-center text-sm text-[#716175]">No book covers have been added.</p>}
        </section> : section === "poems" ? <section className="mt-7 space-y-5">
          <div className="rounded-2xl border border-[#55052d18] bg-white p-5">
            <h2 className="text-lg font-medium text-[#55052d]">Poems</h2>
            <p className="mt-1 text-xs text-[#716175]">No poem text was found in the project. Add only Jessica’s approved poem text, translated for each language.</p>
            <button type="button" onClick={addPoem} className="mt-4 rounded-full bg-[#55052d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#711047]">Add poem</button>
          </div>
          {poemList.length ? <div className="grid gap-4">
            {poemList.map((poem, index) => <article key={poem.id} className="grid gap-4 rounded-2xl border border-[#55052d14] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-medium text-[#55052d]">Poem {index + 1} · {languageLabels[language]}</h3><div className="flex gap-2"><button type="button" className="rounded-full border border-[#d8ccdf] px-3 py-1.5 text-[10px] font-semibold disabled:opacity-40" onClick={() => movePoem(poem.id, -1)} disabled={index === 0} aria-label={`Move poem ${index + 1} earlier`}>Move up ↑</button><button type="button" className="rounded-full border border-[#d8ccdf] px-3 py-1.5 text-[10px] font-semibold disabled:opacity-40" onClick={() => movePoem(poem.id, 1)} disabled={index === poemList.length - 1} aria-label={`Move poem ${index + 1} later`}>Move down ↓</button><button type="button" className="rounded-full border border-red-200 px-3 py-1.5 text-[10px] font-semibold text-red-700" onClick={() => removePoem(poem.id)}>Remove</button></div></div>
              <label className="grid gap-2 text-xs font-semibold text-[#634a69]">Title · {languageLabels[language]}<input className="rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#55052d]" value={poem.title[language]} onChange={(event) => updatePoem(poem.id, "title", event.target.value)} maxLength={200} /></label>
              <label className="grid gap-2 text-xs font-semibold text-[#634a69]">Poem text · {languageLabels[language]}<textarea className="min-h-48 resize-y rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm font-normal leading-7 outline-none focus:border-[#55052d]" value={poem.body[language]} onChange={(event) => updatePoem(poem.id, "body", event.target.value)} maxLength={20000} rows={8} /></label>
            </article>)}
          </div> : <p className="rounded-2xl bg-white p-8 text-center text-sm text-[#716175]">No poems have been added yet.</p>}
        </section> : <section className="mt-7 space-y-6">
          <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-[#d8ccdf] px-6 py-4 text-xs text-[#634a69]">
              <span className="font-semibold">Navigation</span>
              <InlineEdit value={content[language].about} onSave={(v)=>updateField("about",v)} />
              <InlineEdit value={content[language].gallery} onSave={(v)=>updateField("gallery",v)} />
              <InlineEdit value={content[language].studentArtworkNav} onSave={(v)=>updateField("studentArtworkNav",v)} />
              <InlineEdit value={content[language].paintNightNav} onSave={(v)=>updateField("paintNightNav",v)} />
              <InlineEdit value={content[language].booksNav} onSave={(v)=>updateField("booksNav",v)} />
              <InlineEdit value={content[language].poemsNav} onSave={(v)=>updateField("poemsNav",v)} />
              <InlineEdit value={content[language].contact} onSave={(v)=>updateField("contact",v)} />
            </div>
            <div className="grid min-h-[60vh] place-items-center bg-[#eee4ef] px-6 py-20 text-center">
              <div className="max-w-3xl"><p className="mb-4 text-xs uppercase tracking-[.2em] text-[#805b88]"><InlineEdit value={content[language].visualArtist} onSave={(v)=>updateField("visualArtist",v)} /></p><h2 className="text-[clamp(48px,9vw,112px)] font-normal leading-none tracking-[-.06em] text-[#55052d]">Jessica Carrasco</h2><p className="mt-6 text-xl text-[#634a69]"><InlineEdit value={content[language].intro} onSave={(v)=>updateField("intro",v)} /></p><InlineEdit value={content[language].scroll} onSave={(v)=>updateField("scroll",v)} className="mt-8 text-xs uppercase tracking-widest" /></div>
            </div>
            <div className="grid gap-8 px-6 py-10 sm:px-10">
              <section aria-labelledby="admin-hero-image-heading" className="border-b border-[#d8ccdf] pb-8">
                <h2 id="admin-hero-image-heading" className="text-lg font-medium text-[#55052d]">{heroImageUi.heading}</h2>
                <p className="mt-1 text-xs text-[#716175]">{heroImageUi.help}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[#f0eaf3]"><Image src={heroPreviewSrc} alt={heroImageUi.previewAlt} fill unoptimized sizes="(max-width: 640px) 100vw, 50vw" className="object-cover object-[center_42%]" /></div>
                  <div>
                    <p className="text-xs font-semibold text-[#634a69]">{heroImageUi.current}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#716175]">{heroImageUi.recommendation}</p>
                    <label className="mt-4 flex w-fit cursor-pointer items-center justify-center rounded-full border border-[#55052d55] px-4 py-2 text-xs font-semibold text-[#55052d] hover:bg-[#f4edf5]">{uploading ? heroImageUi.optimizing : heroImageUi.upload}<input className="sr-only" type="file" accept="image/*" onChange={addHeroImage} disabled={uploading} /></label>
                  </div>
                </div>
              </section>
              <section aria-labelledby="admin-about-heading" className="border-b border-[#d8ccdf] pb-10">
                <h2 id="admin-about-heading" className="mb-6 text-3xl text-[#55052d]"><InlineEdit value={content[language].aboutJessica} onSave={(v)=>updateField("aboutJessica",v)} /></h2>
                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                  {aboutPaintings.map((selectedId,index)=>{const fallback=defaultAboutPaintings[index];const item=gallery.find((image)=>image.id===selectedId);const src=uploadsById.get(selectedId)?.dataUrl??item?.src??fallback.src;return <div key={index} className="rounded-xl border border-[#55052d18] bg-[#faf8fb] p-3">
                    <p className="mb-2 text-xs font-semibold text-[#634a69]">About photo {index+1}</p>
                    <div className="relative aspect-[.9] overflow-hidden rounded-lg bg-[#f0eaf3]"><Image src={src} alt={item?.title[language]??fallback.alt[language]} fill unoptimized className="object-cover" /></div>
                    <label className="mt-3 flex cursor-pointer items-center justify-center rounded-full border border-[#55052d55] px-3 py-2 text-xs font-semibold text-[#55052d] hover:bg-[#f4edf5]">Upload replacement<input className="sr-only" type="file" accept="image/*" onChange={(event)=>addImages(event,index)} disabled={uploading}/></label>
                  </div>})}
                </div>
                <InlineEdit value={content[language].story} onSave={(v)=>updateField("story",v)} multiline className="block text-sm leading-7 text-[#584564]" />
              </section>

              <section aria-labelledby="admin-gallery-heading" className="border-b border-[#d8ccdf] pb-10">
                <div className="relative isolate overflow-hidden rounded-xl bg-[#f5f0f6]" aria-label={content[language].gallery}>
                  <div className="grid h-[min(82vw,760px)] min-h-[560px] grid-cols-[35%_16.25%_16.25%_16.25%_16.25%] gap-2 overflow-hidden py-2 pl-2 pr-4 max-lg:grid-cols-[35%_32.5%_32.5%] max-sm:min-h-0 max-sm:grid-cols-2">
                    <div className="flex flex-col justify-center rounded-[12px] p-[clamp(16px,3vw,36px)] max-sm:col-span-2 max-sm:min-h-[190px]">
                      <h2 id="admin-gallery-heading" className="text-[clamp(34px,4.4vw,64px)] font-normal leading-none tracking-[-.055em] text-[#55052d]"><InlineEdit value={content[language].gallery} onSave={(v)=>updateField("gallery",v)} /></h2>
                      <p className="mb-5 mt-4 text-sm text-[#716175]"><InlineEdit value={content[language].galleryDescription} onSave={(v)=>updateField("galleryDescription",v)} multiline /></p>
                      <span className="w-fit border-b border-[#71617566] py-2 text-[10px] font-medium uppercase text-[#55052d]"><InlineEdit value={content[language].viewGallery} onSave={(v)=>updateField("viewGallery",v)} /> ↗</span>
                    </div>
                    <GalleryColumns items={gallery.filter((item)=>item.kind==="art"||item.kind==="illustration")} language={language} srcForItem={(item)=>uploadsById.get(item.id)?.dataUrl??item.src} />
                  </div>
                </div>
              </section>

              <section aria-labelledby="admin-students-heading" className="border-b border-[#d8ccdf] pb-10">
                <h2 id="admin-students-heading" className="text-4xl text-[#55052d]"><InlineEdit value={content[language].studentTitle} onSave={(v)=>updateField("studentTitle",v)} /></h2>
                <p className="mt-3 text-sm text-[#716175]"><InlineEdit value={content[language].studentDescription} onSave={(v)=>updateField("studentDescription",v)} multiline /></p>
                {gallery.filter((item)=>item.kind==="student").length ? <div className="student-gallery__rail mt-5" aria-label={content[language].studentGridLabel}>{gallery.filter((item)=>item.kind==="student").map((item)=><article key={item.id} className="student-gallery__card"><div className="relative h-full w-full"><Image src={uploadsById.get(item.id)?.dataUrl??item.src} alt={item.title[language]} fill unoptimized className="object-cover"/>{(item.title[language]||item.description?.[language])&&<div className="student-gallery__caption">{item.title[language]&&<h3>{item.title[language]}</h3>}{item.description?.[language]&&<p>{item.description[language]}</p>}</div>}</div></article>)}</div> : <p className="mt-5 rounded-xl bg-[#f5f0f6] p-5 text-sm text-[#625462]">No Student Artwork images yet. Add an image in the Gallery tab.</p>}
                <p className="mt-4 text-xs text-[#716175]">Publication note: <InlineEdit value={content[language].studentNote} onSave={(v)=>updateField("studentNote",v)} /></p>
                <div className="mt-4 grid gap-3 text-xs text-[#716175] sm:grid-cols-2"><p>Empty slot label: <InlineEdit value={content[language].studentPlaceholder} onSave={(v)=>updateField("studentPlaceholder",v)} /></p><p>Accessible gallery label: <InlineEdit value={content[language].studentGridLabel} onSave={(v)=>updateField("studentGridLabel",v)} /></p></div>
              </section>

              <section aria-labelledby="admin-paintnight-heading" className="border-b border-[#d8ccdf] pb-10">
                <h2 id="admin-paintnight-heading" className="text-4xl text-[#55052d]"><InlineEdit value={content[language].paintNightSectionTitle} onSave={(v)=>updateField("paintNightSectionTitle",v)} /></h2>
                <p className="mt-3 text-sm text-[#584564]"><InlineEdit value={content[language].paintNightSectionDescription} onSave={(v)=>updateField("paintNightSectionDescription",v)} multiline /></p>
                <p className="mt-3 text-xs text-[#716175]">Link label: <InlineEdit value={content[language].paintNightSectionLink} onSave={(v)=>updateField("paintNightSectionLink",v)} /></p>
                <p className="mt-3 text-xs text-[#716175]">Art caption: <InlineEdit value={content[language].paintNightCaption} onSave={(v)=>updateField("paintNightCaption",v)} /></p>
              </section>

              <section aria-labelledby="admin-books-preview-heading" className="border-b border-[#d8ccdf] pb-10">
                <h2 id="admin-books-preview-heading" className="text-4xl text-[#55052d]"><InlineEdit value={content[language].booksTitle} onSave={(v)=>updateField("booksTitle",v)} /></h2>
                <p className="mt-3 text-sm text-[#584564]"><InlineEdit value={content[language].booksBody} onSave={(v)=>updateField("booksBody",v)} multiline /></p>
                {gallery.filter((item) => item.kind === "book").length ? <div className="mt-5 grid gap-4 sm:grid-cols-3">{gallery.filter((item) => item.kind === "book").map((book) => <article key={book.id} className="overflow-hidden rounded-xl border border-[#55052d18] bg-white"><div className="relative aspect-[.76] bg-[#f0eaf3]"><Image src={uploadsById.get(book.id)?.dataUrl ?? book.src} alt={book.title[language]} fill unoptimized className="object-cover" /></div><div className="p-3"><p className="font-medium">{book.title[language]}</p>{book.description?.[language] && <p className="mt-2 text-xs text-[#625462]">{book.description[language]}</p>}</div></article>)}</div> : <p className="mt-4 rounded-xl bg-[#f5f0f6] p-5 text-sm text-[#625462]"><InlineEdit value={content[language].booksEmpty} onSave={(v)=>updateField("booksEmpty",v)} /></p>}
              </section>

              <section aria-labelledby="admin-poems-preview-heading" className="border-b border-[#d8ccdf] pb-10">
                <h2 id="admin-poems-preview-heading" className="text-4xl text-[#55052d]"><InlineEdit value={content[language].poemsTitle} onSave={(v)=>updateField("poemsTitle",v)} /></h2>
                {poemList.filter((poem) => poem.title[language].trim() || poem.body[language].trim()).length ? <div className="mt-5 grid gap-4">{poemList.filter((poem) => poem.title[language].trim() || poem.body[language].trim()).map((poem) => <article key={poem.id} className="rounded-xl border border-[#55052d18] bg-white p-5">{poem.title[language].trim() && <h3 className="font-medium text-[#55052d]">{poem.title[language]}</h3>}{poem.body[language].trim() && <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#514354]">{poem.body[language]}</p>}</article>)}</div> : <p className="mt-4 rounded-xl bg-[#f5f0f6] p-5 text-sm text-[#625462]"><InlineEdit value={content[language].poemsEmpty} onSave={(v)=>updateField("poemsEmpty",v)} /></p>}
              </section>

              <section aria-labelledby="admin-contact-heading">
                <h2 id="admin-contact-heading" className="text-4xl text-[#55052d]"><InlineEdit value={content[language].contactSectionTitle} onSave={(v)=>updateField("contactSectionTitle",v)} /></h2>
                <p className="mt-3 text-sm text-[#584564]"><InlineEdit value={content[language].contactSectionDescription} onSave={(v)=>updateField("contactSectionDescription",v)} multiline /></p>
                <p className="mt-3 text-xs text-[#716175]">Form link label: <InlineEdit value={content[language].contactSectionLink} onSave={(v)=>updateField("contactSectionLink",v)} /></p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-[#634a69]">Contact email (shared across languages)<input type="email" autoComplete="email" className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm font-normal" value={content.en.contactEmailSetting} onChange={(event)=>updateContactSetting("contactEmailSetting",event.target.value)} placeholder="name@example.com" /></label>
                  <label className="block text-xs font-semibold text-[#634a69]">Instagram URL<input type="url" className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm font-normal" value={content.en.instagramUrl} onChange={(event)=>updateContactSetting("instagramUrl",event.target.value)} placeholder="https://…" /></label>
                  <label className="block text-xs font-semibold text-[#634a69]">Facebook URL<input type="url" className="mt-2 w-full rounded-lg border border-[#d8ccdf] px-3 py-2.5 text-sm font-normal" value={content.en.facebookUrl} onChange={(event)=>updateContactSetting("facebookUrl",event.target.value)} placeholder="https://…" /></label>
                </div>
                <p className="mt-3 text-xs text-[#716175]">The email address must be filled in before the local form can open a message. Blank social links appear as non-clickable setup labels.</p>
              </section>
              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d8ccdf] pt-6 text-sm text-[#716175]"><span>Jessica Carrasco</span><InlineEdit value={content[language].footerRole} onSave={(v)=>updateField("footerRole",v)} /><InlineEdit value={content[language].backToTop} onSave={(v)=>updateField("backToTop",v)} /></footer>
            </div>
          </section>
        </section>}

        <p className="mt-6 text-xs text-[#716175]">Drafts are stored in this browser. Publishing commits the approved text, image titles, and compressed images to GitHub and triggers a Vercel deployment.</p>
      </div>
    </main>
  );
}
