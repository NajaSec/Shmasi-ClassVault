# راهنمای افزودن و مدیریت محتوا در Shmasi-ClassVault

این راهنما دقیقاً منطبق بر ساختار واقعی پروژه و اسکیمای `src/content.config.ts` است. برای افزودن درس یا جزوه جدید **هیچ نیازی به تغییر کد صفحات و کامپوننت‌های فرانت‌اند ندارید**.

---

## ۱. ساختار پوشه‌ها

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

## ۲. افزودن یک درس جدید

یک فایل جدید در مسیر `src/content/courses/fa/<slug>.md` (و در صورت نیاز نسخه انگلیسی در `en/<slug>.md`) بسازید:

```markdown
---
slug: "linux-administration"
lang: "fa"
code: "SYS-204"
title: "مدیریت سیستم‌های لینوکس"
description: "مدیریت سرویس‌ها با systemd، شبکه‌بندی لینوکس، فایروال، لاگ‌ها و امن‌سازی سرور."
department: "مهندسی شبکه"
instructor: "گروه سیستم‌ها"
semester: "بهار ۱۴۰۶"
credits: 3
level: "intermediate"
featured: true
order: 4
---

توضیحات تکمیلی و سرفصل درس در این بخش قرار می‌گیرد.
```

---

## ۳. افزودن جزوه، نمونه سوال، پاسخنامه، خلاصه یا منبع تکمیلی

کافیست یک فایل `.md` یا `.mdx` داخل پوشه `src/content/resources/<course-slug>/` ایجاد کنید.

### فیلدهای اجباری Frontmatter

- `title`: عنوان سند
- `description`: توضیح کوتاه (حداقل ۱۰ کاراکتر)
- `course`: باید دقیقاً برابر `slug` یکی از دروس موجود باشد
- `type`: یکی از مقادیر `lecture`، `exam`، `solution`، `summary`، `reference`
- `lang`: مقدار `fa` یا `en`
- `date`: تاریخ به فرمت `YYYY-MM-DD`
- `status`: یکی از مقادیر `published`، `draft`، `review`، `archived` (اسناد `draft` در خروجی نهایی منتشر نمی‌شوند)

### پیوست کردن فایل PDF

1. فایل PDF را داخل `public/pdfs/<course-slug>/` ذخیره کنید.
2. در Frontmatter سند، فیلد `pdf: "<course-slug>/<file>.pdf"` را اضافه کنید.
3. دکمه‌های «مشاهده PDF» و «دانلود فایل» و همچنین صفحه اختصاصی نمایشگر PDF به‌صورت خودکار ساخته می‌شوند.

### اتصال نسخه فارسی و انگلیسی یک سند

به هر دو فایل یک مقدار یکسان برای `translationKey` بدهید (مثلاً `translationKey: "net101-vlan"`). پس از این کار، دکمه تغییر زبان در هدر سایت کاربر را مستقیماً به نسخه ترجمه‌شده همان سند هدایت می‌کند.

---

## ۴. پیش‌نمایش، اعتبارسنجی و انتشار با Git

```bash
# اجرای پیش‌نمایش محلی
npm run dev

# بررسی خطاهای متادیتا، مسیر PDF و تایپ‌های TypeScript
npm run check

# ساخت نسخه نهایی و تست جستجوی Pagefind
npm run build
npm run preview

# انتشار در گیت‌هاب
git add .
git commit -m "content: افزودن جزوه جدید"
git push origin main
```

پس از `push` روی شاخه `main`، گردش‌کار `.github/workflows/deploy.yml` سایت را به‌صورت خودکار می‌سازد و روی GitHub Pages مستقر می‌کند.
