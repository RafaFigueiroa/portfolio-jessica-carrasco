/**
 * Published gallery files are emitted as a JSON array in TypeScript. The
 * checked-in seed file may instead use TypeScript spreads, which are not JSON.
 * Parse only the literal serialization format we emit; never evaluate source.
 */
export function parsePublishedGallerySource(source: string): unknown[] | null {
  const match = source.match(/export const galleryItems: GalleryItem\[\] = ([\s\S]*);\s*$/);
  if (!match) return null;
  try {
    const value: unknown = JSON.parse(match[1]);
    return Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}
