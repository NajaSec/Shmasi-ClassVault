import type { Lang } from './i18n';

const RAW_BASE = import.meta.env.BASE_URL || '/';

export function getBasePath(): string {
  if (RAW_BASE === '/') return '';
  return RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;
}

export function withBase(path: string): string {
  if (!path) return `${getBasePath()}/`;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = getBasePath();
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (base && (normalized === base || normalized.startsWith(`${base}/`))) {
    return normalized;
  }
  return `${base}${normalized}`;
}

export function stripBase(pathname: string): string {
  const base = getBasePath();
  if (base && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname;
}

export function homeUrl(lang: Lang): string {
  return withBase(`/${lang}/`);
}

export function coursesUrl(lang: Lang): string {
  return withBase(`/${lang}/courses/`);
}

export function courseUrl(lang: Lang, courseSlug: string): string {
  return withBase(`/${lang}/courses/${courseSlug}/`);
}

export function archiveUrl(lang: Lang): string {
  return withBase(`/${lang}/resources/`);
}

export function resourceUrl(lang: Lang, resourceSlug: string): string {
  return withBase(`/${lang}/resources/${resourceSlug}/`);
}

export function pdfViewerUrl(lang: Lang, resourceSlug: string): string {
  return withBase(`/${lang}/pdf/${resourceSlug}/`);
}

export function searchUrl(lang: Lang): string {
  return withBase(`/${lang}/search/`);
}

export function workflowUrl(lang: Lang): string {
  return withBase(`/${lang}/workflow/`);
}

export function pdfAssetUrl(relativePdfPath: string): string {
  const clean = relativePdfPath.replace(/^\/+/, '').replace(/^pdfs\//, '');
  return withBase(`/pdfs/${clean}`);
}

export function attachmentAssetUrl(relativePath: string): string {
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath;
  }
  const clean = relativePath.replace(/^\/+/, '');
  return withBase(`/${clean}`);
}
