export type Lang = 'fa' | 'en';
export type ResourceType = 'lecture' | 'exam' | 'solution' | 'summary' | 'reference';
export type ResourceStatus = 'published' | 'draft' | 'review' | 'archived';

export const LANGS: Lang[] = ['fa', 'en'];
export const DEFAULT_LANG: Lang = 'fa';

export function isLang(value: string | undefined): value is Lang {
  return value === 'fa' || value === 'en';
}

export function getDir(lang: Lang): 'rtl' | 'ltr' {
  return lang === 'fa' ? 'rtl' : 'ltr';
}

export function getOtherLang(lang: Lang): Lang {
  return lang === 'fa' ? 'en' : 'fa';
}

export function formatDate(date: Date, lang: Lang): string {
  const locale = lang === 'fa' ? 'fa-IR' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatNumber(num: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(num);
}

export interface UIStrings {
  siteName: string;
  siteTagline: string;
  nav: {
    home: string;
    courses: string;
    archive: string;
    search: string;
    workflow: string;
    skipToContent: string;
    menu: string;
    close: string;
    switchLang: string;
  };
  home: {
    eyebrow: string;
    headline: string;
    intro: string;
    browseCourses: string;
    openArchive: string;
    searchPlaceholder: string;
    metrics: {
      courses: string;
      documents: string;
      pdfs: string;
      languages: string;
    };
    coursesHeading: string;
    coursesSub: string;
    viewAllCourses: string;
    featuredHeading: string;
    recentHeading: string;
    viewFullArchive: string;
    archiveNoteTitle: string;
    archiveNoteBody: string;
    workflowLink: string;
  };
  courses: {
    directoryTitle: string;
    directoryDesc: string;
    courseInfo: string;
    code: string;
    department: string;
    instructor: string;
    semester: string;
    credits: string;
    level: string;
    resourcesCount: string;
    overview: string;
    noResources: string;
    noResourcesHint: string;
    allCourses: string;
    levels: Record<'introductory' | 'intermediate' | 'advanced', string>;
  };
  types: Record<ResourceType, { singular: string; plural: string }>;
  statuses: Record<ResourceStatus, string>;
  archive: {
    title: string;
    description: string;
    filterCourse: string;
    filterType: string;
    filterLang: string;
    filterQuery: string;
    allCourses: string;
    allTypes: string;
    allLangs: string;
    onlyFa: string;
    onlyEn: string;
    resetFilters: string;
    showingCount: string;
    emptyTitle: string;
    emptyBody: string;
  };
  doc: {
    toc: string;
    onThisPage: string;
    readingTime: string;
    published: string;
    updated: string;
    course: string;
    type: string;
    status: string;
    language: string;
    translationAvailable: string;
    readTranslation: string;
    pdfAttached: string;
    openPdfViewer: string;
    downloadPdf: string;
    attachments: string;
    relatedResources: string;
    previousDoc: string;
    nextDoc: string;
    copyCode: string;
    copied: string;
    courseMaterials: string;
  };
  pdf: {
    titleSuffix: string;
    backToDoc: string;
    backToCourse: string;
    backToArchive: string;
    download: string;
    fullscreen: string;
    openNewTab: string;
    pages: string;
    fileSize: string;
    mobileHint: string;
    missingTitle: string;
    missingBody: string;
    loadErrorTitle: string;
    loadErrorBody: string;
  };
  search: {
    title: string;
    description: string;
    placeholder: string;
    shortcutHint: string;
    resultsCount: string;
    noResultsTitle: string;
    noResultsBody: string;
    loading: string;
    enginePagefind: string;
    engineFallback: string;
    clear: string;
    openDocument: string;
  };
  workflow: {
    title: string;
    description: string;
  };
  footer: {
    builtWith: string;
    staticNote: string;
    repository: string;
    contentGuide: string;
  };
  errors: {
    notFoundTitle: string;
    notFoundBody: string;
    goHome: string;
    goSearch: string;
  };
}

export const UI: Record<Lang, UIStrings> = {
  fa: {
    siteName: 'Shmasi-ClassVault',
    siteTagline: 'پایگاه دانش و آرشیو منابع دانشگاهی',
    nav: {
      home: 'صفحه اصلی',
      courses: 'دروس',
      archive: 'آرشیو منابع',
      search: 'جستجو',
      workflow: 'راهنمای انتشار',
      skipToContent: 'پرش به محتوای اصلی',
      menu: 'منو',
      close: 'بستن',
      switchLang: 'English',
    },
    home: {
      eyebrow: 'پلتفرم نشر علمی و مدیریت دانش',
      headline: 'آرشیو ساختاریافته جزوات، امتحانات و خلاصه دروس دانشگاهی',
      intro: 'محیطی متمرکز برای مطالعه جزوات درسی، بررسی نمونه سوالات امتحانی و پاسخنامه‌ها، و جستجوی سریع در محتوای علمی به زبان‌های فارسی و انگلیسی.',
      browseCourses: 'مرور دروس',
      openArchive: 'آرشیو کامل منابع',
      searchPlaceholder: 'جستجو در جزوات، دروس، امتحانات و کدها...',
      metrics: {
        courses: 'درس فعال',
        documents: 'سند علمی',
        pdfs: 'فایل PDF',
        languages: 'زبان پشتیبانی‌شده',
      },
      coursesHeading: 'دروس ارائه شده',
      coursesSub: 'دسترسی مستقیم به جزوات، سوالات امتحانی و منابع هر درس',
      viewAllCourses: 'مشاهده همه دروس',
      featuredHeading: 'منابع برگزیده و کلیدی',
      recentHeading: 'تازه‌ترین اسناد منتشرشده',
      viewFullArchive: 'مشاهده کل آرشیو',
      archiveNoteTitle: 'معماری مبتنی بر Markdown و Git',
      archiveNoteBody: 'تمامی دروس و جزوات به‌صورت فایل‌های Markdown/MDX با اعتبارسنجی خودکار مدیریت می‌شوند و بدون تغییر کد رابط کاربری قابل توسعه هستند.',
      workflowLink: 'مطالعه راهنمای افزودن محتوا',
    },
    courses: {
      directoryTitle: 'فهرست دروس',
      directoryDesc: 'مجموعه دروس سازمان‌یافته به همراه جزوات، سوالات امتحانی، پاسخنامه‌ها و خلاصه‌ها.',
      courseInfo: 'مشخصات درس',
      code: 'کد درس',
      department: 'گروه آموزشی',
      instructor: 'مدرس',
      semester: 'نیمسال',
      credits: 'تعداد واحد',
      level: 'سطح',
      resourcesCount: 'تعداد منابع',
      overview: 'معرفی و سرفصل درس',
      noResources: 'هنوز منبعی برای این درس ثبت نشده است.',
      noResourcesHint: 'برای افزودن جزوه جدید، یک فایل Markdown در پوشه این درس ایجاد کنید.',
      allCourses: 'همه دروس',
      levels: {
        introductory: 'مقدماتی',
        intermediate: 'متوسط',
        advanced: 'پیشرفته',
      },
    },
    types: {
      lecture: { singular: 'جزوه درسی', plural: 'جزوات درسی' },
      exam: { singular: 'نمونه سوال', plural: 'نمونه سوالات امتحانی' },
      solution: { singular: 'پاسخنامه', plural: 'پاسخنامه‌ها و حل تمرین' },
      summary: { singular: 'خلاصه درس', plural: 'خلاصه‌ها و جمع‌بندی' },
      reference: { singular: 'منبع تکمیلی', plural: 'منابع تکمیلی و مرجع' },
    },
    statuses: {
      published: 'منتشرشده',
      draft: 'پیش‌نویس',
      review: 'در حال بازبینی',
      archived: 'آرشیوشده',
    },
    archive: {
      title: 'آرشیو مرکزی منابع',
      description: 'مرور و فیلتر تمامی جزوات، نمونه سوالات، پاسخنامه‌ها، خلاصه‌ها و منابع تکمیلی.',
      filterCourse: 'درس',
      filterType: 'نوع منبع',
      filterLang: 'زبان',
      filterQuery: 'فیلتر عنوان یا کلمه کلیدی',
      allCourses: 'همه دروس',
      allTypes: 'همه انواع',
      allLangs: 'همه زبان‌ها',
      onlyFa: 'فارسی',
      onlyEn: 'انگلیسی',
      resetFilters: 'پاک کردن فیلترها',
      showingCount: 'نمایش {count} مورد از {total} منبع',
      emptyTitle: 'منبعی با این مشخصات یافت نشد',
      emptyBody: 'فیلترهای انتخابی را تغییر دهید یا جستجوی کامل متن را امتحان کنید.',
    },
    doc: {
      toc: 'فهرست مطالب',
      onThisPage: 'در این صفحه',
      readingTime: '{min} دقیقه مطالعه',
      published: 'تاریخ انتشار',
      updated: 'به‌روزرسانی',
      course: 'درس',
      type: 'نوع سند',
      status: 'وضعیت',
      language: 'زبان',
      translationAvailable: 'نسخه انگلیسی این سند موجود است.',
      readTranslation: 'مشاهده نسخه انگلیسی',
      pdfAttached: 'نسخه PDF این سند در دسترس است',
      openPdfViewer: 'مشاهده PDF',
      downloadPdf: 'دانلود فایل',
      attachments: 'فایل‌های پیوست و تکمیلی',
      relatedResources: 'منابع مرتبط',
      previousDoc: 'سند قبلی',
      nextDoc: 'سند بعدی',
      copyCode: 'کپی کد',
      copied: 'کپی شد',
      courseMaterials: 'منابع این درس',
    },
    pdf: {
      titleSuffix: 'نمایشگر PDF',
      backToDoc: 'بازگشت به متن سند',
      backToCourse: 'صفحه درس',
      backToArchive: 'آرشیو منابع',
      download: 'دانلود PDF',
      fullscreen: 'تمام‌صفحه',
      openNewTab: 'باز کردن در تب جدید',
      pages: 'صفحه',
      fileSize: 'حجم فایل',
      mobileHint: 'در برخی مرورگرهای موبایل، نمایش مستقیم PDF محدود است. می‌توانید فایل را در تب جدید باز یا دانلود کنید.',
      missingTitle: 'فایل PDF یافت نشد',
      missingBody: 'مسیر فایل PDF در مخزن موجود نیست یا هنوز اضافه نشده است.',
      loadErrorTitle: 'خطا در بارگذاری نمایشگر مرورگر',
      loadErrorBody: 'مرورگر شما نمایش داخلی PDF را مسدود کرده یا پشتیبانی نمی‌کند. از دکمه دانلود یا باز کردن در تب جدید استفاده کنید.',
    },
    search: {
      title: 'جستجوی محتوا',
      description: 'جستجوی تمام‌متن در عنوان، توضیحات، دروس و متن کامل اسناد به فارسی و انگلیسی.',
      placeholder: 'عبارت مورد نظر را وارد کنید (مثلاً: OSI، زمان‌بندی پردازش، حد تابع)...',
      shortcutHint: 'کلید میانبر: / یا Ctrl+K',
      resultsCount: '{count} نتیجه یافت شد',
      noResultsTitle: 'نتیجه‌ای یافت نشد',
      noResultsBody: 'عبارت دیگری را جستجو کنید یا فیلترهای درس و نوع منبع را بازنشانی کنید.',
      loading: 'در حال جستجو...',
      enginePagefind: 'موتور جستجوی تمام‌متن Pagefind',
      engineFallback: 'شاخص جستجوی محلی (حالت توسعه)',
      clear: 'پاک کردن',
      openDocument: 'مطالعه سند',
    },
    workflow: {
      title: 'جریان کار ویرایش و انتشار محتوا',
      description: 'نحوه افزودن دروس، نگارش جزوات در VS Code، اعتبارسنجی خودکار و انتشار روی GitHub Pages.',
    },
    footer: {
      builtWith: 'ساخته‌شده با Astro، TypeScript و Markdown برای میزبانی استاتیک GitHub Pages.',
      staticNote: 'ویرایش واقعی اسناد از طریق VS Code و مخزن Git انجام می‌شود.',
      repository: 'مخزن GitHub',
      contentGuide: 'راهنمای افزودن محتوا',
    },
    errors: {
      notFoundTitle: 'صفحه مورد نظر یافت نشد',
      notFoundBody: 'ممکن است آدرس تغییر کرده باشد یا این سند هنوز به این زبان منتشر نشده باشد.',
      goHome: 'بازگشت به صفحه اصلی',
      goSearch: 'جستجو در آرشیو',
    },
  },
  en: {
    siteName: 'Shmasi-ClassVault',
    siteTagline: 'Academic Knowledge & Course Archive',
    nav: {
      home: 'Home',
      courses: 'Courses',
      archive: 'Archive',
      search: 'Search',
      workflow: 'Workflow',
      skipToContent: 'Skip to main content',
      menu: 'Menu',
      close: 'Close',
      switchLang: 'فارسی',
    },
    home: {
      eyebrow: 'Academic Publishing & Knowledge Platform',
      headline: 'Structured archive of lecture notes, past exams, and technical study material',
      intro: 'A disciplined environment for reading course notes, solving past exams with verified answer keys, and searching bilingual academic documentation in Persian and English.',
      browseCourses: 'Browse Courses',
      openArchive: 'Explore Archive',
      searchPlaceholder: 'Search lectures, courses, exams, formulas...',
      metrics: {
        courses: 'Active Courses',
        documents: 'Documents',
        pdfs: 'PDF Resources',
        languages: 'Languages',
      },
      coursesHeading: 'Course Directory',
      coursesSub: 'Direct access to lecture notes, exams, solutions, and summaries by course',
      viewAllCourses: 'All Courses',
      featuredHeading: 'Featured Resources',
      recentHeading: 'Recently Published',
      viewFullArchive: 'View Full Archive',
      archiveNoteTitle: 'Markdown & Git-First Architecture',
      archiveNoteBody: 'Every course and lecture is authored as validated Markdown/MDX in VS Code. Adding new material never requires modifying frontend components.',
      workflowLink: 'Read Content Publishing Guide',
    },
    courses: {
      directoryTitle: 'Course Directory',
      directoryDesc: 'Organized university courses with lecture notes, past exam papers, answer keys, and summaries.',
      courseInfo: 'Course Details',
      code: 'Code',
      department: 'Department',
      instructor: 'Instructor',
      semester: 'Semester',
      credits: 'Credits',
      level: 'Level',
      resourcesCount: 'Resources',
      overview: 'Course Overview',
      noResources: 'No resources have been published for this course yet.',
      noResourcesHint: 'Add a Markdown or MDX file under this course directory to publish material.',
      allCourses: 'All Courses',
      levels: {
        introductory: 'Introductory',
        intermediate: 'Intermediate',
        advanced: 'Advanced',
      },
    },
    types: {
      lecture: { singular: 'Lecture', plural: 'Lecture Notes' },
      exam: { singular: 'Exam', plural: 'Past Exams' },
      solution: { singular: 'Solution', plural: 'Answer Keys & Solutions' },
      summary: { singular: 'Summary', plural: 'Summaries' },
      reference: { singular: 'Reference', plural: 'Supplementary References' },
    },
    statuses: {
      published: 'Published',
      draft: 'Draft',
      review: 'In Review',
      archived: 'Archived',
    },
    archive: {
      title: 'Resource Archive',
      description: 'Browse and filter every lecture, past exam, answer key, summary, and reference across the archive.',
      filterCourse: 'Course',
      filterType: 'Resource Type',
      filterLang: 'Language',
      filterQuery: 'Filter by title or keyword',
      allCourses: 'All Courses',
      allTypes: 'All Types',
      allLangs: 'All Languages',
      onlyFa: 'Persian (FA)',
      onlyEn: 'English (EN)',
      resetFilters: 'Reset Filters',
      showingCount: 'Showing {count} of {total} resources',
      emptyTitle: 'No matching resources',
      emptyBody: 'Adjust the selected filters or try full-text search to locate material.',
    },
    doc: {
      toc: 'Table of Contents',
      onThisPage: 'On this page',
      readingTime: '{min} min read',
      published: 'Published',
      updated: 'Updated',
      course: 'Course',
      type: 'Type',
      status: 'Status',
      language: 'Language',
      translationAvailable: 'A Persian version of this document is available.',
      readTranslation: 'Read Persian Version',
      pdfAttached: 'PDF version attached to this document',
      openPdfViewer: 'Open PDF Viewer',
      downloadPdf: 'Download PDF',
      attachments: 'Supplementary Attachments',
      relatedResources: 'Related Resources',
      previousDoc: 'Previous',
      nextDoc: 'Next',
      copyCode: 'Copy',
      copied: 'Copied',
      courseMaterials: 'Course Materials',
    },
    pdf: {
      titleSuffix: 'PDF Viewer',
      backToDoc: 'Back to Document',
      backToCourse: 'Course Page',
      backToArchive: 'Archive',
      download: 'Download PDF',
      fullscreen: 'Fullscreen',
      openNewTab: 'Open in New Tab',
      pages: 'pages',
      fileSize: 'File size',
      mobileHint: 'Inline PDF embedding is limited on some mobile browsers. Use Open in New Tab or Download for the best reading view.',
      missingTitle: 'PDF File Not Found',
      missingBody: 'The referenced PDF path does not exist in the repository yet.',
      loadErrorTitle: 'Unable to Render Embedded PDF',
      loadErrorBody: 'Your browser blocked or could not display the inline PDF preview. Use Download or Open in New Tab instead.',
    },
    search: {
      title: 'Search Knowledge Base',
      description: 'Full-text search across titles, descriptions, courses, types, and document content in English and Persian.',
      placeholder: 'Search topics, terms, or codes (e.g., OSI, scheduling, subnetting)...',
      shortcutHint: 'Shortcut: / or Ctrl+K',
      resultsCount: '{count} results found',
      noResultsTitle: 'No results found',
      noResultsBody: 'Try a different term or clear your course and resource type filters.',
      loading: 'Searching...',
      enginePagefind: 'Pagefind Static Full-Text Engine',
      engineFallback: 'Local Archive Index (Dev Mode)',
      clear: 'Clear',
      openDocument: 'Open Document',
    },
    workflow: {
      title: 'Content Authoring & Publishing Workflow',
      description: 'How to add courses, write Markdown lectures in VS Code, validate metadata, and publish via GitHub Pages.',
    },
    footer: {
      builtWith: 'Built with Astro, TypeScript, and Markdown for static GitHub Pages deployment.',
      staticNote: 'Content is authored and versioned through VS Code and Git.',
      repository: 'GitHub Repository',
      contentGuide: 'Content Guide',
    },
    errors: {
      notFoundTitle: 'Page Not Found',
      notFoundBody: 'The URL may have changed or this document is not yet available in this language.',
      goHome: 'Return Home',
      goSearch: 'Search Archive',
    },
  },
};
