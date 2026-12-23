import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang, ResourceType } from './i18n';

export type CourseEntry = CollectionEntry<'courses'>;
export type ResourceEntry = CollectionEntry<'resources'>;

export const TYPE_ORDER: ResourceType[] = ['lecture', 'exam', 'solution', 'summary', 'reference'];

/**
 * Derives a clean, predictable URL slug from frontmatter override or file id.
 * Example id: "computer-networks/osi-model.fa.mdx" -> "osi-model"
 */
export function getResourceSlug(entry: ResourceEntry): string {
  if (entry.data.slug) return entry.data.slug;
  const filename = entry.id.split('/').pop() ?? entry.id;
  return filename
    .replace(/\.(mdx|md)$/i, '')
    .replace(/\.(fa|en)$/i, '')
    .toLowerCase();
}

export function calculateReadingTime(body: string | undefined, lang: Lang): number {
  if (!body) return 1;
  const plain = stripMarkdown(body);
  const words = plain.split(/\s+/).filter(Boolean).length;
  const wpm = lang === 'fa' ? 175 : 210;
  return Math.max(1, Math.ceil(words / wpm));
}

export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|-]+/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function getAllCourses(): Promise<CourseEntry[]> {
  const courses = await getCollection('courses');
  return courses.sort((a, b) => a.data.order - b.data.order || a.data.code.localeCompare(b.data.code));
}

export async function getCoursesByLang(lang: Lang): Promise<CourseEntry[]> {
  const all = await getAllCourses();
  return all.filter((c) => c.data.lang === lang);
}

export async function getCourseBySlug(slug: string, lang: Lang): Promise<CourseEntry | undefined> {
  const all = await getAllCourses();
  return all.find((c) => c.data.slug === slug && c.data.lang === lang)
    ?? all.find((c) => c.data.slug === slug);
}

export async function getAllResources(includeDrafts = false): Promise<ResourceEntry[]> {
  const resources = await getCollection('resources');
  return resources
    .filter((r) => includeDrafts || r.data.status !== 'draft')
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getResourcesByLang(lang: Lang): Promise<ResourceEntry[]> {
  const all = await getAllResources();
  return all.filter((r) => r.data.lang === lang);
}

export async function getCourseResources(courseSlug: string, lang: Lang): Promise<ResourceEntry[]> {
  const all = await getAllResources();
  const inLang = all.filter((r) => r.data.course === courseSlug && r.data.lang === lang);
  return sortCourseResources(inLang);
}

export function sortCourseResources(items: ResourceEntry[]): ResourceEntry[] {
  return [...items].sort((a, b) => {
    const orderA = a.data.order ?? 999;
    const orderB = b.data.order ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export function groupResourcesByType(items: ResourceEntry[]): Map<ResourceType, ResourceEntry[]> {
  const map = new Map<ResourceType, ResourceEntry[]>();
  for (const type of TYPE_ORDER) {
    const filtered = sortCourseResources(items.filter((i) => i.data.type === type));
    if (filtered.length > 0) {
      map.set(type, filtered);
    }
  }
  return map;
}

export async function findTranslation(entry: ResourceEntry): Promise<ResourceEntry | undefined> {
  if (!entry.data.translationKey) return undefined;
  const all = await getAllResources();
  return all.find(
    (item) =>
      item.data.translationKey === entry.data.translationKey &&
      item.data.lang !== entry.data.lang
  );
}

export async function findCourseTranslation(courseSlug: string, targetLang: Lang): Promise<CourseEntry | undefined> {
  const all = await getAllCourses();
  return all.find((c) => c.data.slug === courseSlug && c.data.lang === targetLang);
}

export async function getRelatedResources(entry: ResourceEntry): Promise<ResourceEntry[]> {
  const all = await getAllResources();
  const currentSlug = getResourceSlug(entry);

  // Explicit related links first
  const explicit: ResourceEntry[] = [];
  for (const ref of entry.data.related) {
    const match = all.find(
      (r) =>
        r.data.lang === entry.data.lang &&
        (getResourceSlug(r) === ref || r.data.translationKey === ref)
    ) ?? all.find((r) => getResourceSlug(r) === ref || r.data.translationKey === ref);
    if (match && match.id !== entry.id && !explicit.some((e) => e.id === match.id)) {
      explicit.push(match);
    }
  }

  if (explicit.length >= 3) return explicit.slice(0, 4);

  // Fill from same course in same language
  const sameCourse = all.filter(
    (r) =>
      r.id !== entry.id &&
      r.data.course === entry.data.course &&
      r.data.lang === entry.data.lang &&
      getResourceSlug(r) !== currentSlug &&
      !explicit.some((e) => e.id === r.id)
  );

  return [...explicit, ...sameCourse].slice(0, 4);
}

export async function getPrevNextResources(
  entry: ResourceEntry
): Promise<{ prev?: ResourceEntry; next?: ResourceEntry }> {
  const siblings = await getCourseResources(entry.data.course, entry.data.lang);
  const idx = siblings.findIndex((item) => item.id === entry.id);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? siblings[idx - 1] : undefined,
    next: idx < siblings.length - 1 ? siblings[idx + 1] : undefined,
  };
}

export async function getArchiveStats() {
  const [courses, resources] = await Promise.all([getAllCourses(), getAllResources()]);
  const uniqueCourseSlugs = new Set(courses.map((c) => c.data.slug));
  const pdfCount = resources.filter((r) => Boolean(r.data.pdf)).length;
  return {
    coursesCount: uniqueCourseSlugs.size,
    resourcesCount: resources.length,
    pdfCount,
    languagesCount: 2,
  };
}
