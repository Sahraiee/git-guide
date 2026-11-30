# Git Guide · آموزش Git

A bilingual (Persian / English) Git learning site and reference for beginners and professionals: commands with every option explained, schematic diagrams, real-world scenarios, a built-in practice console that simulates a Git repository, and a ready-to-use `SKILL.md` for AI agents.

**Live site:** https://sahraiee.github.io/git-guide/

## Features

- Persian and English, one static page per topic and language (SEO-friendly: canonical, hreflang, JSON-LD, sitemap)
- Beginner-first explanations plus complete option references, levels (Beginner / Intermediate / Pro) and a learning path
- Simple commit-graph diagrams that show the subtle differences (merge vs rebase, reset vs revert, fetch vs pull ...)
- Story-style scenarios: the situation first, then the solution
- Practice console: a Git simulator (branches, merge conflicts, remotes, rebase, stash, `.gitignore`) saved in your browser, with guided tasks (`task` / `check`)
- Search, copy buttons, warnings on dangerous commands, cheat sheet, glossary, common errors
- Conventions packaged as an agent-friendly skill (`SKILL.md`)

## Project structure

```
├─ build.js            static site generator
├─ css/style.css
├─ fonts/              Vazirmatn font + OFL license
├─ js/                 content and behaviour (data, details, reference, diagrams,
│                      scenarios, content2, agent, components, console, app)
└─ docs/               generated site (served by GitHub Pages)
```

## Build and publish

1. Install Node.js 16+.
2. `node build.js https://USERNAME.github.io/REPO`
3. Push, then **Settings → Pages → Deploy from a branch → `/docs`**.

## Add or edit content

Content lives in `js/*.js`. A topic is one array:
`[group, "id", [title fa, en], [blurb fa, en], [lead fa, en], "command|note fa|note en"]`
Extra blocks (terms, diagrams, solutions) go in `EXTRA["id"]`. Rebuild after editing.

## License

Copyright © 2026 [YOUR FULL NAME]. **All rights reserved.** See [LICENSE](LICENSE). The code and content may not be copied, modified, or redistributed without written permission.

Third-party: [Vazirmatn](https://github.com/rastikerdar/vazirmatn) font, SIL Open Font License 1.1 (`fonts/OFL.txt`).

---

<div dir="rtl">

## آموزش Git (فارسی)

سایت آموزشی و مرجع دو زبانهٔ Git برای مبتدی‌ها و حرفه‌ای‌ها: دستورها با توضیح کامل همهٔ گزینه‌ها، شکل‌های شماتیک، سناریوهای واقعی، کنسول تمرینی که یک مخزن گیت را شبیه‌سازی می‌کند و یک `SKILL.md` آمادهٔ استفاده برای ایجنت‌های هوش مصنوعی.

**آدرس سایت:** https://sahraiee.github.io/git-guide/

### ساخت و انتشار

۱. Node.js نسخهٔ ۱۶ یا بالاتر را نصب کنید.
۲. دستور `node build.js https://USERNAME.github.io/REPO` را اجرا کنید.
۳. پروژه را push کنید و در **Settings ← Pages** شاخه و پوشهٔ `/docs` را انتخاب کنید.

### مجوز

حق نشر © ۲۰۲۶ [نام شما]. **همهٔ حقوق محفوظ است.** کپی، ویرایش و بازنشر کد و محتوا بدون اجازهٔ کتبی ممنوع است. جزئیات در فایل [LICENSE](LICENSE).

فونت [وزیرمتن](https://github.com/rastikerdar/vazirmatn) با مجوز SIL Open Font License 1.1 است (`fonts/OFL.txt`).

</div>
