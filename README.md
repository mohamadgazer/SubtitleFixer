<div align="center">

# SubtitleFixer

**A lightweight, offline tool for repairing misplaced punctuation in subtitle files.**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](#)
[![Runs in browser](https://img.shields.io/badge/runs-in%20your%20browser-orange.svg)](#privacy)
[![No uploads](https://img.shields.io/badge/uploads-none-brightgreen.svg)](#privacy)

### [▶ Try it online](https://mohamadgazer.github.io/SubtitleFixer/) · [⬇ Download ZIP](https://github.com/mohamadgazer/SubtitleFixer/archive/refs/heads/main.zip) · [العربية](#العربية)

<img src="docs/before-after.svg" alt="Before and after: a question mark at the start of an Arabic subtitle line is moved to the end" width="820">

<!-- Add a real screenshot of the app here once you have one:
<img src="docs/screenshot.png" alt="SubtitleFixer preview screen" width="820">
-->

</div>

---

## What does it do?

In right-to-left (and some mixed) subtitle files, punctuation marks often end up at the **start** of a line, so the player displays them on the wrong side:

```text
Before:  ؟ما اسمك
After:   ما اسمك؟

Before:  ,hello there
After:   hello there,
```

SubtitleFixer scans the subtitle text lines, finds punctuation at the beginning of a line, and moves it to the end. It runs entirely in your browser: no account, server, upload, or AI required.

## Features

- Local processing in a modern browser, nothing leaves your device.
- SRT input (`.srt` and `.txt`).
- Language punctuation profiles: Arabic, Persian, Hebrew, English, French, Spanish, and custom/mixed.
- Optional colon handling.
- **Before/after preview** before you download anything.
- Preserves cue numbers, timestamps, line endings, and original line breaks.
- Exports UTF-8 **without a BOM** for compatibility with subtitle players and browser extensions.
- Original files are never overwritten.

## Quick Start

1. Open the [online version](https://mohamadgazer.github.io/SubtitleFixer/), or download the [ZIP](https://github.com/mohamadgazer/SubtitleFixer/archive/refs/heads/main.zip) / clone the repo.
2. Drop an `.srt` file into the page.
3. Choose the language profile that matches your subtitle.
4. Review the proposed changes in the preview.
5. Download the fixed file and test it in your player.

### Run locally (recommended for offline use)

Some browsers restrict JavaScript modules when `index.html` is opened directly from disk. The most reliable way is a tiny local server:

```bash
git clone https://github.com/mohamadgazer/SubtitleFixer.git
cd SubtitleFixer
python -m http.server 8000
```

Then open <http://localhost:8000/>. No build step and no dependencies are needed.

> After the app files are on your device, subtitle processing needs no internet connection. The online version needs a connection only to load the page.

## Supported Punctuation Profiles

| Profile        | Punctuation considered at line start |
| -------------- | ------------------------------------ |
| Arabic         | `، ؛ , . ؟ !`                        |
| Persian        | `، ؛ , . ؟ !`                        |
| Hebrew         | `, . ; : ? ! ׳ ״`                    |
| English        | `, . ; ! ? …`                        |
| French         | `, ; : ! ? .`                        |
| Spanish        | `, ; : . ! ? ¿ ¡`                    |
| Custom / mixed | Common Arabic and Latin punctuation  |

The colon (`:`) can be enabled separately. It is off by default because colons are often used in speaker labels (for example `Ahmed: hello`).

## Privacy

Your subtitle file is read and processed in your browser. SubtitleFixer contains no analytics, tracking, remote API calls, or upload mechanism.

## Limitations

SubtitleFixer uses deterministic text rules, not artificial intelligence. It does not understand the meaning of a sentence, and a punctuation mark at the start of a line may occasionally be intentional, so **always review the preview before using the output**.

- It only fixes misplaced punctuation at the beginning of subtitle text lines.
- It does not translate, rewrite grammar, synchronize timing, or guarantee a fix for every RTL/LTR rendering issue.
- The parser does a basic timing-line check; it is not a full validator for every subtitle dialect. **SRT is the only supported format** in this release.
- Files are expected to be UTF-8. If your subtitle shows garbled characters (common with old Arabic files saved as `windows-1256`), convert it to UTF-8 first.

## Project Structure

```text
SubtitleFixer/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── parser.js
│   └── languages/
│       └── profiles.js
├── tests/
├── docs/
│   └── before-after.svg
├── package.json
├── .nojekyll
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Running the tests

```bash
npm test
```

## Roadmap

- [ ] WebVTT (`.vtt`) support
- [ ] ASS/SSA support
- [ ] Batch processing of multiple files
- [ ] Input encoding detection (for example `windows-1256`)

## Contributing

Bug reports, language-profile improvements, tests, and documentation updates are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE).

---

<div dir="rtl">

## العربية

**SubtitleFixer** أداة مجانية ومفتوحة المصدر لإصلاح مواضع علامات الترقيم في ملفات الترجمة SRT.

### المشكلة

في ملفات الترجمة العربية وغيرها من اللغات التي تُكتب من اليمين إلى اليسار، تظهر علامات الترقيم أحيانًا في بداية السطر فتُعرض في الجهة الخاطئة:

```text
قبل:  ؟ما اسمك
بعد:  ما اسمك؟
```

### المميزات

- تعمل محليًا داخل المتصفح ولا ترفع ملفاتك إلى الإنترنت.
- لا تحتاج إلى AI أو تثبيت مكتبات، وتعمل بدون اتصال بعد تنزيل ملفاتها.
- تدعم الترجمات العربية والفارسية والعبرية والإنجليزية والفرنسية والإسبانية.
- تعرض التعديلات المقترحة قبل تنزيل الملف.
- تحافظ على أرقام المقاطع والتوقيتات وتقسيم الأسطر.
- تصدّر الملف بترميز UTF-8 دون BOM لتجنب مشكلات التوافق مع بعض المشغلات.
- لا تعدّل الملف الأصلي أبدًا.

### طريقة الاستخدام

1. افتح [النسخة الأونلاين](https://mohamadgazer.github.io/SubtitleFixer/) أو نزّل المشروع وشغّله محليًا.
2. اسحب ملف `.srt` إلى الصفحة.
3. اختر لغة الترجمة المناسبة.
4. راجع المعاينة (قبل/بعد).
5. نزّل الملف المُصلَح وجرّبه في المشغّل.

### تنبيهات

- الأداة تعتمد على قواعد نصية ولا تفهم سياق الجملة؛ لذلك **راجع المعاينة قبل اعتماد الملف**.
- الصيغة المدعومة حاليًا هي SRT فقط.
- الملفات يجب أن تكون بترميز UTF-8. إذا ظهرت رموز غريبة (شائع في الملفات القديمة بترميز `windows-1256`) فحوّل الملف إلى UTF-8 أولًا.
- دعم اللغات يعني استخدام مجموعات علامات ترقيم مناسبة، وليس ضمان معالجة جميع قواعد الكتابة الخاصة بكل لغة.

</div>
