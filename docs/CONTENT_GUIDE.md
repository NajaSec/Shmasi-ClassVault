# Shmasi-ClassVault Content Authoring Guide

This guide matches the exact directory structure and Astro 5 Content Collections schema in `src/content.config.ts`. Adding new courses or lectures never requires editing `.astro` frontend components.

---

## 1. Directory Structure

```text
src/content/
├── courses/
│   ├── fa/<course-slug>.md
│   └── en/<course-slug>.md
└── resources/
    └── <course-slug>/
        ├── <doc-slug>.fa.md
        └── <doc-slug>.en.mdx
public/
├── pdfs/<course-slug>/<file>.pdf
└── images/<course-slug>/<image>.webp
```

---

## 2. Create a New Course

Create a course file under `src/content/courses/fa/<slug>.md` and/or `src/content/courses/en/<slug>.md`:

```markdown
---
slug: "data-structures"
lang: "en"
code: "CS-202"
title: "Data Structures & Algorithms"
description: "Trees, graphs, hashing, sorting, and asymptotic complexity analysis."
department: "Computer Engineering"
instructor: "Dr. Example"
semester: "Spring 2027"
credits: 3
level: "intermediate"
featured: true
order: 4
---

Optional course overview and syllabus notes rendered on the course page.
```

Use the **exact same `slug`** in both `fa` and `en` files so the Language Switcher pairs them automatically.

---

## 3. Create a New Lecture / Exam / Solution / Summary / Reference

Create a `.md` or `.mdx` file inside `src/content/resources/<course-slug>/`.

### Required Frontmatter Fields

| Field | Allowed Values | Notes |
| :--- | :--- | :--- |
| `title` | string (min 3 chars) | Document heading |
| `description` | string (min 10 chars) | Shown in archive, SEO, and search |
| `course` | string | Must match an existing course `slug` |
| `type` | `lecture` \| `exam` \| `solution` \| `summary` \| `reference` | Categorizes document automatically |
| `lang` | `fa` \| `en` | Sets RTL/LTR direction and route locale |
| `date` | `YYYY-MM-DD` | Publication date |
| `status` | `published` \| `draft` \| `review` \| `archived` | `draft` is excluded from production output |

### Optional Frontmatter Fields

- `updated`: `YYYY-MM-DD`
- `slug`: explicit URL slug override (otherwise derived cleanly from filename without `.fa`/`.en`)
- `translationKey`: shared string pairing Persian & English versions (e.g., `"cs202-trees-01"`)
- `order`: number controlling Previous/Next sequence inside the course
- `featured`: `true` / `false` (surfaces on homepage)
- `tags`: `["Trees", "AVL"]`
- `pdf`: relative path inside `public/pdfs/` (e.g., `"data-structures/avl-trees.pdf"`)
- `pdfPages`: integer page count
- `pdfSize`: human-readable size (e.g., `"1.8 MB"`)
- `attachments`: array of `{ label, path, kind, size }`
- `related`: array of related resource slugs or `translationKey`s

### Example Lecture File

```markdown
---
title: "Binary Search Trees & Rotations"
description: "Invariant proofs, insertion/deletion complexity, and AVL balancing rotations."
course: "data-structures"
type: "lecture"
lang: "en"
date: 2027-02-15
status: "published"
translationKey: "cs202-bst"
order: 1
pdf: "data-structures/bst-slides.pdf"
pdfPages: 24
pdfSize: "1.2 MB"
---

## Tree Invariant

For every node $x$, all keys in the left subtree satisfy $k < x.\text{key}$ and all keys in the right subtree satisfy $k > x.\text{key}$.
```

---

## 4. Attach a PDF or Supplementary File

1. Copy the PDF into `public/pdfs/<course-slug>/<filename>.pdf`.
2. Add `pdf: "<course-slug>/<filename>.pdf"` to the document's frontmatter.
3. The document page automatically displays **Open PDF Viewer** and **Download PDF** actions, and builds a dedicated `/<lang>/pdf/<slug>/` viewer route.
4. For extra files (e.g., Packet Tracer `.pkt` files, datasets, code zips), place them in `public/attachments/` and list them under `attachments:` in frontmatter.

---

## 5. Pair Persian and English Translations

Give both files the same `translationKey`:
- `src/content/resources/computer-networks/vlan-guide.fa.md` -> `translationKey: "net101-vlan"`
- `src/content/resources/computer-networks/vlan-guide.en.md` -> `translationKey: "net101-vlan"`

The header Language Switcher and document translation button automatically link directly between the two pages.

---

## 6. Images, Code, Tables, and Math

- **Images with captions**: Place images in `public/images/<course-slug>/` and reference them using the GitHub Pages base path or standard Markdown/HTML `<figure>`:
  ```html
  <figure>
    <img src="/Shmasi-ClassVault/images/computer-networks/topology.png" alt="VLAN topology diagram" />
    <figcaption>Figure 1: Trunk and access port topology across two switches.</figcaption>
  </figure>
  ```
- **Code blocks**: Use fenced code blocks with a language tag (`bash`, `c`, `python`, `sql`). Copy buttons and LTR isolation are applied automatically.
- **Tables**: Standard GFM tables are automatically wrapped in responsive horizontal scroll containers.
- **Math (KaTeX)**: Use `$inline$` and `$$display$$` blocks. Display equations automatically stay LTR and horizontally scrollable on small screens.

---

## 7. Local Preview, Validation & Publishing via Git

```bash
# 1. Start live dev preview
npm run dev

# 2. Validate frontmatter, course links, PDF files, and TypeScript types
npm run check

# 3. Test full production build + Pagefind search locally
npm run build
npm run preview

# 4. Publish via Git
git add .
git commit -m "content(net-101): add VLAN lecture and handout PDF"
git push origin main
```

GitHub Actions automatically builds and deploys to `https://najasec.github.io/Shmasi-ClassVault/`.
