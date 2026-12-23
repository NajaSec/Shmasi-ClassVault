---
title: "خلاصه جامع حد، پیوستگی و قضایای کلیدی ریاضی عمومی ۱"
description: "مرور فشرده تعریف دقیق حد، رفع ابهام‌های رایج، قضیه فشردگی (ساندویچ) و شرایط پیوستگی برای آمادگی امتحان."
course: "calculus-1"
type: "summary"
lang: "fa"
date: 2026-12-08
status: "published"
order: 1
featured: false
tags: ["Calculus", "Limits", "Continuity", "Summary"]
---

## تعریف دقیق حد (اپسیلون–دلتا)

می‌گوییم $\lim_{x \to a} f(x) = L$ هرگاه به ازای هر $\varepsilon > 0$ عددی مانند $\delta > 0$ وجود داشته باشد که:

$$
0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon
$$

## حدهای مثلثاتی و نمایی پرکاربرد در امتحانات

- $\lim_{x \to 0} \frac{\sin x}{x} = 1$
- $\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}$
- $\lim_{x \to 0} (1 + x)^{1/x} = e$
- $\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e$

## قضیه فشردگی (Squeeze Theorem)

اگر در همسایگی نقطه $a$ (به‌جز احتمالاً خود $a$) نامساوی $g(x) \le f(x) \le h(x)$ برقرار باشد و $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$، آنگاه:

$$
\lim_{x \to a} f(x) = L
$$

## سه شرط پیوستگی تابع در نقطه $a$

1. مقدار $f(a)$ تعریف شده باشد.
2. حد $\lim_{x \to a} f(x)$ موجود و متناهی باشد.
3. برابری $\lim_{x \to a} f(x) = f(a)$ برقرار باشد.
