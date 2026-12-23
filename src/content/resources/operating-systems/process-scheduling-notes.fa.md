---
title: "الگوریتم‌های زمان‌بندی پردازنده (CPU Scheduling)"
description: "بررسی معیارهای ارزیابی زمان‌بندی، الگوریتم‌های FCFS، SJF، Round Robin و زمان‌بند CFS در هسته لینوکس."
course: "operating-systems"
type: "lecture"
lang: "fa"
date: 2026-11-18
status: "published"
translationKey: "os201-cpu-scheduling"
order: 1
featured: true
tags: ["CPU Scheduling", "OS", "Linux", "Round Robin"]
pdf: "operating-systems/process-scheduling-slides.pdf"
pdfPages: 1
pdfSize: "3 KB"
related: ["linux-permissions-cheatsheet"]
---

## معیارهای کلیدی ارزیابی زمان‌بند

برای مقایسه الگوریتم‌های زمان‌بندی پردازنده از سه شاخص زمانی اصلی استفاده می‌شود:

$$
\text{Turnaround Time (TAT)} = CT - AT
$$

$$
\text{Waiting Time (WT)} = TAT - BT
$$

در روابط بالا $AT$ زمان ورود (`Arrival Time`)، $BT$ زمان انفجار پردازنده (`Burst Time`) و $CT$ زمان اتمام (`Completion Time`) است.

## مقایسه الگوریتم‌های کلاسیک

| الگوریتم | نوع اجرا | مزیت اصلی | نقطه ضعف کلیدی |
| :--- | :--- | :--- | :--- |
| `FCFS` | غیرانحصاری (Non-preemptive) | پیاده‌سازی ساده با صف FIFO | اثر کاروان (Convoy Effect) |
| `SJF` | غیرانحصاری | کمینه کردن میانگین زمان انتظار | احتمال گرسنگی (Starvation) کارهای طولانی |
| `SRTF` | انحصاری (Preemptive) | بهینه در حضور زمان ورود متفاوت | سربار تعویض زمینه و نیاز به تخمین Burst |
| `Round Robin` | انحصاری با کوانتوم $q$ | عدالت و زمان پاسخگویی مناسب | انتخاب $q$ خیلی کوچک باعث افزایش Context Switch می‌شود |

## نگاهی به زمان‌بند لینوکس

در لینوکس مدرن از زمان‌بندهای منصفانه مبتنی بر زمان مجازی اجرا (`vruntime`) استفاده می‌شود تا پردازش‌هایی که زمان کمتری از CPU گرفته‌اند اولویت بالاتری داشته باشند. برای مشاهده سیاست زمان‌بندی یک پردازش زنده می‌توان از ابزار `chrt` استفاده کرد:

```bash
chrt -p $$
ps -eo pid,ni,pri,cls,comm --sort=-pri | head -n 10
```
