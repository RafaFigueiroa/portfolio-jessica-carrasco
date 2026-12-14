import { NextResponse } from "next/server";
import { copy, Language, SiteCopy } from "@/app/components/copy";
import { GalleryItem, galleryItems as initialGallery } from "@/app/components/gallery-data";
import { defaultAboutPaintings } from "@/app/components/about-paintings";
import { defaultHeroImage } from "@/app/components/hero-image";
import type { Poem } from "@/app/components/poem-data";

const copyPath = "app/components/copy.ts";
const galleryPath = "app/components/gallery-data.ts";
const aboutPaintingsPath = "app/components/about-paintings.ts";
const heroImagePath = "app/components/hero-image.ts";
const poemsPath = "app/components/poem-data.ts";
const languages: Language[] = ["en", "pt", "es"];
const fields = Object.keys(copy.en) as (keyof typeof copy.en)[];
const maxRequestBytes = 3_800_000;
const maxUploadBytes = 1_200_000;
const maxUploadCount = 3;

type UploadPayload = { id: string; fileName: string; base64: string };
type PublishPayload = { copy: SiteCopy; gallery: GalleryItem[]; poems: Poem[]; uploads: UploadPayload[]; aboutPaintings: string[]; heroImage: string; heroUpload: UploadPayload | null };

function isValidCopy(value: unknown): value is SiteCopy {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const content = value as Record<string, unknown>;
  if (Object.keys(content).length !== languages.length) return false;
  return languages.every((language) => {
    const locale = content[language];
    if (!locale || typeof locale !== "object" || Array.isArray(locale)) return false;
    const strings = locale as Record<string, unknown>;
    return Object.keys(strings).length === fields.length && fields.every((field) => typeof strings[field] === "string" && (strings[field] as string).length <= 5000);
  });
}

function isValidGallery(value: unknown): value is GalleryItem[] {
  if (!Array.isArray(value) || value.length > 300) return false;
  const ids = new Set<string>();
  return value.every((item: unknown) => {
    if (!item || typeof item !== "object") return false;
    const work = item as Partial<GalleryItem>;
    if (typeof work.id !== "string" || work.id.length > 80 || ids.has(work.id)) return false;
    ids.add(work.id);
    if (work.kind !== "art" && work.kind !== "illustration" && work.kind !== "student" && work.kind !== "paint-night" && work.kind !== "book" && work.kind !== "about") return false;
    if (typeof work.src !== "string" || work.src.length > 300) return false;
    if (!work.title || typeof work.title !== "object") return false;
    const title = work.title as Record<string, unknown>;
    if (!languages.every((language) => typeof title[language] === "string" && (title[language] as string).length <= 160)) return false;
    if (work.description !== undefined) {
      if (!work.description || typeof work.description !== "object" || Array.isArray(work.description)) return false;
      const description = work.description as Record<string, unknown>;
      if (!languages.every((language) => typeof description[language] === "string" && (description[language] as string).length <= 5000)) return false;
    }
    if (work.link !== undefined) {
      if (typeof work.link !== "string" || work.link.length > 2000) return false;
      if (work.link) {
        try {
          const url = new URL(work.link);
          if (url.protocol !== "https:" && url.protocol !== "http:") return false;
        } catch {
          return false;
        }
      }
    }
    return true;
  });
}

function isValidPoems(value: unknown): value is Poem[] {
  if (!Array.isArray(value) || value.length > 100) return false;
  const ids = new Set<string>();
  return value.every((item: unknown) => {
    if (!item || typeof item !== "object") return false;
    const poem = item as Partial<Poem>;
    if (typeof poem.id !== "string" || poem.id.length > 80 || ids.has(poem.id)) return false;
    ids.add(poem.id);
    if (!poem.title || !poem.body || typeof poem.title !== "object" || typeof poem.body !== "object") return false;
    const title = poem.title as Record<string, unknown>;
    const body = poem.body as Record<string, unknown>;
    return languages.every((language) => typeof title[language] === "string" && title[language].length <= 200 && typeof body[language] === "string" && body[language].length <= 20000);
  });
}

function isValidUploads(value: unknown): value is UploadPayload[] {
  if (!Array.isArray(value) || value.length > maxUploadCount) return false;
  const ids = new Set<string>();
  return value.every((item: unknown) => {
    if (!item || typeof item !== "object") return false;
    const upload = item as Partial<UploadPayload>;
    if (typeof upload.id !== "string" || !/^upload-[0-9a-f-]{36}$/i.test(upload.id) || ids.has(upload.id)) return false;
    ids.add(upload.id);
    return typeof upload.fileName === "string" && upload.fileName.length <= 255 && typeof upload.base64 === "string" && upload.base64.length > 0 && upload.base64.length <= 1_700_000 && /^[A-Za-z0-9+/]+={0,2}$/.test(upload.base64);
  });
}

function isValidHeroUpload(value: unknown): value is UploadPayload | null {
  return value === null || isValidUploads([value as UploadPayload]);
}

function isValidHeroImage(value: unknown, upload: UploadPayload | null): value is string {
  if (typeof value !== "string" || value.length > 300) return false;
  if (value.startsWith("pending:")) return upload !== null && value === "pending:" + upload.id;
  return upload === null && /^\/assets\/[A-Za-z0-9._/-]+$/.test(value) && !value.includes("..");
}

function isValidAboutPaintings(value: unknown, gallery: GalleryItem[]) {
  if (!Array.isArray(value) || value.length !== 3 || value.some((id) => typeof id !== "string" || id.length > 80)) return false;
  const allowed = new Set([...defaultAboutPaintings.map((painting) => painting.id), ...gallery.map((item) => item.id)]);
  return value.every((id) => allowed.has(id));
}

function sourceForCopy(content: SiteCopy) {
  return `export type Language = "en" | "pt" | "es";\n\nexport const copy = ${JSON.stringify(content, null, 2)} as const;\n\nexport type SiteCopy = {\n  [L in Language]: { [K in keyof typeof copy.en]: string };\n};\n`;
}

function sourceForGallery(items: GalleryItem[]) {
  return `import type { Language } from "./copy";\n\nexport type GalleryItem = {\n  id: string;\n  kind: "art" | "illustration" | "student" | "paint-night" | "book" | "about";\n  src: string;\n  title: Record<Language, string>;\n  description?: Record<Language, string>;\n  link?: string;\n};\n\nexport const galleryItems: GalleryItem[] = ${JSON.stringify(items, null, 2)};\n`;
}

function sourceForAboutPaintings(ids: string[]) {
  return `import type { Language } from "./copy";\n\nexport type AboutPainting = { id: string; src: string; alt: Record<Language, string> };\n\nexport const defaultAboutPaintings: AboutPainting[] = ${JSON.stringify(defaultAboutPaintings, null, 2)};\n\nexport const aboutPaintingIds = ${JSON.stringify(ids)};\n`;
}

function sourceForHeroImage(src: string) {
  return "export const defaultHeroImage = " + JSON.stringify(defaultHeroImage) + ";\nexport const heroImage = " + JSON.stringify(src) + ";\n";
}

function sourceForPoems(items: Poem[]) {
  return `import type { Language } from "./copy";\n\nexport type Poem = {\n  id: string;\n  title: Record<Language, string>;\n  body: Record<Language, string>;\n};\n\nexport const poems: Poem[] = ${JSON.stringify(items, null, 2)};\n`;
}

function apiHeaders(token: string) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
  };
}

async function githubJson<T>(url: string, token: string, init?: RequestInit) {
  const response = await fetch(url, { ...init, headers: { ...apiHeaders(token), ...init?.headers }, cache: "no-store" });
  const body = await response.json().catch(() => ({})) as T & { message?: string };
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${body.message ?? "request failed"}`);
  return body;
}

export async function POST(request: Request) {
  const token = process.env.GITHUB_TOKEN;
  const repository = process.env.GITHUB_REPOSITORY;
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repository || !/^[\w.-]+\/[\w.-]+$/.test(repository)) {
    return NextResponse.json({ error: "GitHub publishing is not configured. Set GITHUB_TOKEN and GITHUB_REPOSITORY on the server." }, { status: 503 });
  }
  const githubToken = token;

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxRequestBytes) return NextResponse.json({ error: "This publish is too large. Publish no more than three compressed images at a time." }, { status: 413 });

  let payload: Partial<PublishPayload>;
  try {
    payload = await request.json() as Partial<PublishPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON content." }, { status: 400 });
  }
  if (!isValidCopy(payload.copy) || !isValidGallery(payload.gallery) || !isValidPoems(payload.poems) || !isValidUploads(payload.uploads) || !isValidHeroUpload(payload.heroUpload) || !isValidAboutPaintings(payload.aboutPaintings, payload.gallery) || !isValidHeroImage(payload.heroImage, payload.heroUpload)) {
    return NextResponse.json({ error: "The text, gallery, or upload data is invalid." }, { status: 400 });
  }
  const uploads = payload.uploads;
  const heroUpload = payload.heroUpload as UploadPayload | null;
  const selectedAboutPaintings = payload.aboutPaintings as string[];
  if (uploads.length + (heroUpload ? 1 : 0) > maxUploadCount || (heroUpload && uploads.some((upload) => upload.id === heroUpload.id))) {
    return NextResponse.json({ error: "Publish no more than three compressed images at a time." }, { status: 413 });
  }
  const uploadBytes = [...uploads, ...(heroUpload ? [heroUpload] : [])].reduce((total, upload) => total + Math.floor(upload.base64.length * 3 / 4), 0);
  if (uploadBytes > maxUploadBytes * maxUploadCount) return NextResponse.json({ error: "Compressed image uploads exceed the publish size limit." }, { status: 413 });

  const uploadedIds = new Set(uploads.map((upload) => upload.id));
  if (!payload.gallery.every((item) => !item.src.startsWith("pending:") || (item.src === `pending:${item.id}` && uploadedIds.has(item.id))) || uploads.some((upload) => !payload.gallery!.some((item) => item.id === upload.id && item.src === `pending:${upload.id}`))) {
    return NextResponse.json({ error: "Each new image must have one matching upload." }, { status: 400 });
  }

  const repositoryApi = `https://api.github.com/repos/${repository}`;
  const headers = apiHeaders(token);
  try {
    const ref = await githubJson<{ object: { sha: string } }>(`${repositoryApi}/git/ref/heads/${encodeURIComponent(branch)}`, token);
    const head = await githubJson<{ tree: { sha: string } }>(`${repositoryApi}/git/commits/${ref.object.sha}`, token);
    let previousGallery = initialGallery;

    const existingFile = await fetch(`${repositoryApi}/contents/${galleryPath}?ref=${encodeURIComponent(branch)}`, { headers, cache: "no-store" });
    if (existingFile.ok) {
      const file = await existingFile.json() as { content?: string; encoding?: string };
      if (file.encoding === "base64" && file.content) {
        const source = Buffer.from(file.content.replace(/\s/g, ""), "base64").toString("utf8");
        const match = source.match(/export const galleryItems: GalleryItem\[\] = ([\s\S]*);\s*$/);
        if (match) {
          const parsed: unknown = JSON.parse(match[1]);
          if (isValidGallery(parsed)) previousGallery = parsed;
        }
      }
    } else if (existingFile.status !== 404) {
      return NextResponse.json({ error: `Could not read the current gallery (HTTP ${existingFile.status}).` }, { status: 502 });
    }

    const gallery = payload.gallery.map((item) => item.src.startsWith("pending:")
      ? { ...item, src: `/assets/gallery/${item.id.slice("upload-".length)}.webp` }
      : item);
    const publishedHeroImage = heroUpload
      ? "/assets/hero/" + heroUpload.id.slice("upload-".length) + ".webp"
      : payload.heroImage;

    const tree: { path: string; mode: "100644"; type: "blob"; sha: string | null }[] = [];
    async function addBlob(path: string, content: string, encoding: "utf-8" | "base64" = "utf-8") {
      const blob = await githubJson<{ sha: string }>(`${repositoryApi}/git/blobs`, githubToken, {
        method: "POST",
        body: JSON.stringify({ content, encoding }),
      });
      tree.push({ path, mode: "100644", type: "blob", sha: blob.sha });
    }

    await Promise.all([
      addBlob(copyPath, sourceForCopy(payload.copy)),
      addBlob(galleryPath, sourceForGallery(gallery)),
      addBlob(aboutPaintingsPath, sourceForAboutPaintings(selectedAboutPaintings)),
      addBlob(heroImagePath, sourceForHeroImage(publishedHeroImage)),
      addBlob(poemsPath, sourceForPoems(payload.poems)),
      ...uploads.map((upload) => addBlob(`public/assets/gallery/${upload.id.slice("upload-".length)}.webp`, upload.base64, "base64")),
      ...(heroUpload ? [addBlob("public/assets/hero/" + heroUpload.id.slice("upload-".length) + ".webp", heroUpload.base64, "base64")] : []),
    ]);

    const retainedPaths = new Set(gallery.map((item) => item.src.replace(/^\//, "")));
    for (const oldItem of previousGallery) {
      const oldPath = oldItem.src.replace(/^\//, "").replace(/^assets\//, "public/assets/");
      if ((oldPath.startsWith("public/assets/arts/") || oldPath.startsWith("public/assets/ilustrations/") || oldPath.startsWith("public/assets/gallery/")) && !retainedPaths.has(oldPath.replace(/^public\//, ""))) {
        tree.push({ path: oldPath, mode: "100644", type: "blob", sha: null });
      }
    }

    const nextTree = await githubJson<{ sha: string }>(`${repositoryApi}/git/trees`, token, {
      method: "POST",
      body: JSON.stringify({ base_tree: head.tree.sha, tree }),
    });
    const commit = await githubJson<{ sha: string; html_url?: string }>(`${repositoryApi}/git/commits`, token, {
      method: "POST",
      body: JSON.stringify({ message: "Update portfolio content and gallery from admin", tree: nextTree.sha, parents: [ref.object.sha] }),
    });
    await githubJson(`${repositoryApi}/git/refs/heads/${encodeURIComponent(branch)}`, token, {
      method: "PATCH",
      body: JSON.stringify({ sha: commit.sha, force: false }),
    });

    return NextResponse.json({ ok: true, commitUrl: commit.html_url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown publish error";
    return NextResponse.json({ error: `Could not publish to GitHub: ${message}` }, { status: 502 });
  }
}
