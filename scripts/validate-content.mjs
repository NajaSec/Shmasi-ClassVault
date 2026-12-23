import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES_DIR = path.join(ROOT, 'src', 'content', 'courses');
const RESOURCES_DIR = path.join(ROOT, 'src', 'content', 'resources');
const PDFS_DIR = path.join(ROOT, 'public', 'pdfs');

const VALID_TYPES = new Set(['lecture', 'exam', 'solution', 'summary', 'reference']);
const VALID_STATUSES = new Set(['published', 'draft', 'review', 'archived']);
const VALID_LANGS = new Set(['fa', 'en']);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (/\.(md|mdx)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const data = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('-')) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return data;
}

const errors = [];
const warnings = [];

// 1. Validate courses
const courseFiles = walk(COURSES_DIR);
const courseSlugs = new Set();
const courseLangKeys = new Set();

for (const file of courseFiles) {
  const rel = path.relative(ROOT, file);
  const fm = parseFrontmatter(fs.readFileSync(file, 'utf8'));
  if (!fm) {
    errors.push(`${rel}: Missing YAML frontmatter block.`);
    continue;
  }
  for (const req of ['slug', 'lang', 'code', 'title', 'description']) {
    if (!fm[req]) errors.push(`${rel}: Missing required course field "${req}".`);
  }
  if (fm.lang && !VALID_LANGS.has(fm.lang)) {
    errors.push(`${rel}: Invalid lang "${fm.lang}". Expected fa or en.`);
  }
  if (fm.slug && fm.lang) {
    const key = `${fm.lang}:${fm.slug}`;
    if (courseLangKeys.has(key)) errors.push(`${rel}: Duplicate course "${key}".`);
    courseLangKeys.add(key);
    courseSlugs.add(fm.slug);
  }
}

// 2. Validate resources
const resourceFiles = walk(RESOURCES_DIR);
const routeKeys = new Set();
const translationPairs = new Set();

for (const file of resourceFiles) {
  const rel = path.relative(ROOT, file);
  const fm = parseFrontmatter(fs.readFileSync(file, 'utf8'));
  if (!fm) {
    errors.push(`${rel}: Missing YAML frontmatter block.`);
    continue;
  }
  for (const req of ['title', 'description', 'course', 'type', 'lang', 'date', 'status']) {
    if (!fm[req]) errors.push(`${rel}: Missing required resource field "${req}".`);
  }
  if (fm.type && !VALID_TYPES.has(fm.type)) {
    errors.push(`${rel}: Invalid type "${fm.type}".`);
  }
  if (fm.status && !VALID_STATUSES.has(fm.status)) {
    errors.push(`${rel}: Invalid status "${fm.status}".`);
  }
  if (fm.lang && !VALID_LANGS.has(fm.lang)) {
    errors.push(`${rel}: Invalid lang "${fm.lang}".`);
  }
  if (fm.course && !courseSlugs.has(fm.course)) {
    errors.push(`${rel}: References unknown course "${fm.course}". Create it in src/content/courses/ first.`);
  }
  if (fm.pdf) {
    const cleanPdf = fm.pdf.replace(/^\/+/, '').replace(/^pdfs\//, '');
    const pdfFull = path.join(PDFS_DIR, cleanPdf);
    if (!fs.existsSync(pdfFull)) {
      errors.push(`${rel}: Attached PDF not found at public/pdfs/${cleanPdf}`);
    }
  }
  const derivedSlug = fm.slug || path.basename(file).replace(/\.(mdx|md)$/i, '').replace(/\.(fa|en)$/i, '').toLowerCase();
  const routeKey = `${fm.lang}:${derivedSlug}`;
  if (routeKeys.has(routeKey)) {
    errors.push(`${rel}: Duplicate route slug "${routeKey}".`);
  }
  routeKeys.add(routeKey);

  if (fm.translationKey && fm.lang) {
    const tKey = `${fm.lang}:${fm.translationKey}`;
    if (translationPairs.has(tKey)) {
      errors.push(`${rel}: Duplicate translationKey "${fm.translationKey}" for language "${fm.lang}".`);
    }
    translationPairs.add(tKey);
  }
}

if (warnings.length) {
  console.warn('\nContent validation warnings:');
  warnings.forEach((w) => console.warn(`  - ${w}`));
}

if (errors.length) {
  console.error('\nContent validation failed:');
  errors.forEach((e) => console.error(`  x ${e}`));
  process.exit(1);
}

console.log(`Content validation passed (${courseFiles.length} course files, ${resourceFiles.length} resource files).`);
