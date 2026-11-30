# Git Guide · آموزش Git

A bilingual (Persian / English) Git learning site and reference for beginners and professionals: commands with every option explained, schematic diagrams, real-world scenarios, a built-in practice console that simulates a Git repository, and a ready-to-use `SKILL.md` for AI agents.

**Live site:** https://sahraiee.github.io/git-guide/

## Features

- Persian and English, one static page per topic and language (SEO-friendly: canonical, hreflang, JSON-LD, sitemap, Open Graph and Twitter cards)
- Beginner-first explanations plus complete option references, levels (Beginner / Intermediate / Pro) and a learning path
- Simple commit-graph diagrams that show the subtle differences (merge vs rebase, reset vs revert, fetch vs pull ...)
- 16 story-style scenarios (rebase conflicts, undoing a merge, wrong author, force-pushed commits, fork sync, ...): the situation first, then the solution
- Reading progress: tick topics as read; the home page and sidebar show how far you are
- Practice console: a Git simulator (branches, merge conflicts, remotes, rebase, stash, tags, `.gitignore`) stored in the browser, with guided tasks (`task` / `check`) and toolbar buttons
- Search, copy buttons, warnings on dangerous commands, cheat sheet, glossary, common errors
- Keyboard- and screen-reader-friendly: visible focus rings, `aria-expanded` menu button, `role="log"` console output, Persian `aria-label`s on Persian pages
- Installable: SVG + PNG icons, web app manifest, styled 404 page
- Conventions packaged as an agent-friendly skill (`SKILL.md`)

## Project structure

```
├─ index.html            language picker (remembers your choice)
├─ fa/ en/               one pre-rendered static page per topic
├─ css/style.css
├─ js/bundle.js          content data, shared components and browser behaviour
│                        (also builds the search index and runs the console)
├─ fonts/                Vazirmatn font + OFL license
├─ favicon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
├─ manifest.webmanifest
├─ 404.html, robots.txt, sitemap.xml
└─ LICENSE
```

## Publish

There is no build step: the pages in `fa/` and `en/` are already rendered.

1. Push the repository.
2. **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Add or edit content

Content lives in two places that must stay in sync while there is no generator script:

1. `js/bundle.js` — the `TOPICS` / `EXTRA` data used by the search index and the console. A topic is one array:
   `[group, "id", [title fa, en], [blurb fa, en], [lead fa, en], "command|note fa|note en"]`;
   extra blocks (terms, diagrams, solutions) go in `EXTRA["id"]`.
2. `fa/<id>/index.html` and `en/<id>/index.html` — the rendered article for that topic.

Add new pages to `sitemap.xml` as well, in both languages.

## License

Copyright © 2026 [YOUR FULL NAME]. **All rights reserved.** See [LICENSE](LICENSE). The code and content may not be copied, modified, or redistributed without written permission.

Third-party: [Vazirmatn](https://github.com/rastikerdar/vazirmatn) font, SIL Open Font License 1.1 (`fonts/OFL.txt`).

---

<div dir="rtl">

## آموزش Git (فارسی)

سایت آموزشی و مرجع دو زبانهٔ Git برای مبتدی‌ها و حرفه‌ای‌ها: دستورها با توضیح کامل همهٔ گزینه‌ها، شکل‌های شماتیک، سناریوهای واقعی، کنسول تمرینی که یک مخزن گیت را شبیه‌سازی می‌کند و یک `SKILL.md` آمادهٔ استفاده برای ایجنت‌های هوش مصنوعی.

**آدرس سایت:** https://sahraiee.github.io/git-guide/

### امکانات

- فارسی و انگلیسی، یک صفحهٔ استاتیک برای هر موضوع و هر زبان (سازگار با SEO: canonical، hreflang، JSON-LD، sitemap، Open Graph و کارت توییتر)
- توضیح از صفر برای مبتدی‌ها به‌همراه مرجع کامل گزینه‌ها، سطح‌بندی (مبتدی / متوسط / حرفه‌ای) و مسیر یادگیری
- شکل‌های سادهٔ گراف کامیت برای دیدن تفاوت‌های ظریف (merge و rebase، reset و revert، fetch و pull و…)
- ۱۶ سناریوی واقعی (تداخل rebase، برگرداندن merge، نویسندهٔ اشتباه، force push، سینک فورک و…): اول موقعیت، بعد راه‌حل
- پیشرفت مطالعه: هر موضوع را «خوانده‌شده» علامت بزنید؛ صفحهٔ اصلی و منو نشان می‌دهند چقدر جلو رفته‌اید
- کنسول تمرین: شبیه‌ساز گیت (شاخه، تداخل ادغام، ریموت، rebase، stash، tag و `.gitignore`) که در مرورگر ذخیره می‌شود، با تمرین‌های راهنما (`task` / `check`) و دکمه‌های نوار پایین
- جست‌وجو، دکمهٔ کپی، هشدار روی دستورهای خطرناک، برگهٔ تقلب، واژه‌نامه و خطاهای رایج
- سازگار با صفحه‌کلید و screen reader: حلقهٔ فوکوس دیده‌شدنی، `aria-expanded` روی دکمهٔ منو، `role="log"` برای خروجی کنسول و برچسب‌های فارسی روی صفحات فارسی
- نصب‌شدنی: فاوآیکون SVG و PNG، وب‌اپ منیفست و صفحهٔ ۴۰۴ هم‌شکل سایت
- کانونشن‌ها به‌صورت یک اسکیل آماده برای ایجنت (`SKILL.md`)

### ساختار پروژه

```
├─ index.html            انتخاب زبان (انتخاب شما را به یاد می‌سپارد)
├─ fa/ en/               یک صفحهٔ استاتیک از پیش رندرشده برای هر موضوع
├─ css/style.css
├─ js/bundle.js          دادهٔ محتوا، کامپوننت‌های مشترک و رفتار مرورگر
│                        (ایندکس جست‌وجو و کنسول هم از همین‌جا ساخته می‌شود)
├─ fonts/                فونت وزیرمتن + مجوز OFL
├─ favicon.svg، icon-192.png، icon-512.png، apple-touch-icon.png
├─ manifest.webmanifest
├─ 404.html، robots.txt، sitemap.xml
└─ LICENSE
```

### انتشار

مرحلهٔ بیلد وجود ندارد؛ صفحه‌های `fa/` و `en/` از قبل رندر شده‌اند.

۱. پروژه را push کنید.
۲. در **Settings ← Pages** گزینهٔ **Deploy from a branch** و شاخهٔ `main` و پوشهٔ `/ (root)` را انتخاب کنید.

### ویرایش یا افزودن محتوا

تا وقتی اسکریپت تولید صفحه‌ها بازنگشته، محتوا دو جا نگه‌داری می‌شود و باید هم‌زمان به‌روز شود:

۱. `js/bundle.js` — دادهٔ `TOPICS` و `EXTRA` که ایندکس جست‌وجو و کنسول از آن استفاده می‌کنند. هر موضوع یک آرایه است:
`[group, "id", [عنوان فا, en], [توضیح کوتاه فا, en], [مقدمه فا, en], "دستور|توضیح فا|توضیح en"]`
و بلوک‌های اضافه (اصطلاح، شکل، راه‌حل) در `EXTRA["id"]`.
۲. `fa/<id>/index.html` و `en/<id>/index.html` — مقالهٔ رندرشدهٔ همان موضوع.

صفحهٔ جدید را در `sitemap.xml` و در هر دو زبان اضافه کنید.

### مجوز

حق نشر © ۲۰۲۶ [نام شما]. **همهٔ حقوق محفوظ است.** جزئیات در فایل [LICENSE](LICENSE). کپی، ویرایش و بازنشر کد و محتوا بدون اجازهٔ کتبی ممنوع است.

فونت [وزیرمتن](https://github.com/rastikerdar/vazirmatn) با مجوز SIL Open Font License 1.1 است (`fonts/OFL.txt`).

</div>
