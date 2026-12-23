import type { APIRoute } from 'astro';
import { getAllCourses, getAllResources, getResourceSlug, stripMarkdown } from '@/lib/content';
import { UI } from '@/lib/i18n';
import { pdfViewerUrl, resourceUrl } from '@/lib/paths';

export const GET: APIRoute = async () => {
  const [courses, resources] = await Promise.all([getAllCourses(), getAllResources()]);

  const findCourse = (slug: string, lang: 'fa' | 'en') =>
    courses.find((c) => c.data.slug === slug && c.data.lang === lang) ??
    courses.find((c) => c.data.slug === slug);

  const payload = resources.map((res) => {
    const slug = getResourceSlug(res);
    const course = findCourse(res.data.course, res.data.lang);
    const plain = stripMarkdown(res.body ?? '');
    return {
      slug,
      title: res.data.title,
      description: res.data.description,
      courseSlug: res.data.course,
      courseTitle: course?.data.title ?? res.data.course,
      courseCode: course?.data.code ?? res.data.course.toUpperCase(),
      type: res.data.type,
      typeLabel: UI[res.data.lang].types[res.data.type].singular,
      lang: res.data.lang,
      status: res.data.status,
      date: res.data.date.toISOString(),
      tags: res.data.tags,
      url: resourceUrl(res.data.lang, slug),
      pdfUrl: res.data.pdf ? pdfViewerUrl(res.data.lang, slug) : null,
      excerpt: plain.slice(0, 600),
    };
  });

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
