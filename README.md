# SubtitleFixer

**A lightweight, offline tool for repairing misplaced punctuation in subtitle files.**

SubtitleFixer scans subtitle text lines for punctuation marks placed at the beginning of a line and can move those marks to the end of that line. It runs entirely in your browser: no account, server, upload, or AI required.

> Version 1.0.0 · MIT License

## [Try SubtitleFixer Online](https://mohamadgazer.github.io/SubtitleFixer/)

**GitHub Pages:** [https://mohamadgazer.github.io/SubtitleFixer/](https://mohamadgazer.github.io/SubtitleFixer/)

**Download ZIP:** [Download the main-branch ZIP archive](https://github.com/mohamadgazer/SubtitleFixer/archive/refs/heads/main.zip)

## Features

- Local, offline processing in a modern browser.
- SRT file input (`.srt` and `.txt`).
- Language punctuation profiles: Arabic, Persian, Hebrew, English, French, Spanish, and custom/mixed.
- Optional colon handling.
- Before/after preview before downloading.
- Preserves cue numbers, timestamps, line endings, and original line breaks.
- Exports UTF-8 **without a BOM** for compatibility with subtitle players and browser extensions.
- Original files are never overwritten.

## Quick Start

1. Download the [ZIP archive](https://github.com/mohamadgazer/SubtitleFixer/archive/refs/heads/main.zip) or clone this repository.
2. Open `index.html` in a modern browser.
3. Drop an `.srt` file into the page.
4. Select the language profile that matches the subtitle.
5. Review the proposed changes.
6. Download the repaired file and test it in your subtitle player.

No build step or dependencies are required.

## Online vs Offline Usage

Use **Try SubtitleFixer Online** to open the app on GitHub Pages; an internet connection is needed to load the page. Your subtitle file is still processed only in your browser and is never uploaded.

For offline use, download the ZIP archive or clone the project and run it locally. After the app files are available on your device, subtitle processing does not need an internet connection.

### Run from a local server (optional)

Some browsers restrict JavaScript modules when an HTML file is opened directly. If that happens, run a small local server from the project directory:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Supported Punctuation Profiles

| Profile | Punctuation considered at line start |
| --- | --- |
| Arabic | `، ؛ , . ؟ !` |
| Persian | `، ؛ , . ؟ !` |
| Hebrew | `, . ; : ? ! ׳ ״` |
| English | `, . ; ! ? …` |
| French | `, ; : ! ? .` |
| Spanish | `, ; : . ! ? ¿ ¡` |
| Custom / mixed | Common Arabic and Latin punctuation |

The colon (`:`) can also be enabled separately. It is disabled by default because colons may be used in speaker labels or dialogue formatting.

## Privacy

Your subtitle file is read and processed in your browser. SubtitleFixer contains no analytics, tracking, remote API calls, or upload mechanism.

## Important Limitations

SubtitleFixer uses deterministic text rules, not artificial intelligence. It does not understand the meaning of a sentence. A punctuation mark at the start of a line may occasionally be intentional, so **review the preview before using the output**.

The tool currently focuses on misplaced punctuation at the beginning of subtitle text lines. It does not translate subtitles, rewrite grammar, synchronize timing, or guarantee that every RTL/LTR rendering issue can be fixed.

The parser performs a basic timing-line check; it is not a full formal validator for every subtitle dialect. SRT is the supported format in this release.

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
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

## Contributing

Bug reports, language-profile improvements, tests, and documentation updates are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## العربية

*SubtitleFixer*  اداه 
أداة مجانية ومفتوحة المصدر لإصلاح مواضع علامات الترقيم في ملفات الترجمة SRT.

- تعمل محليًا داخل المتصفح ولا ترفع ملفاتك إلى الإنترنت.
- لا تحتاج إلى AI أو اتصال بالإنترنت أو تثبيت مكتبات.
- تدعم حاليًا ملفات الترجمة العربية والفارسية والعبرية والإنجليزية والفرنسية والإسبانية.
- تعرض التعديلات المقترحة قبل تنزيل الملف.
- تحافظ على أرقام المقاطع والتوقيتات وتقسيم الأسطر.
- تصدّر الملف بترميز UTF-8 دون BOM لتجنب مشكلات التوافق مع بعض مشغلات الترجمة.

**تنبيه:** الأداة تعتمد على قواعد نصية ولا تفهم سياق الجملة؛ لذلك راجع المعاينة قبل اعتماد الملف. دعم اللغات يعني استخدام مجموعات علامات ترقيم مناسبة، وليس ضمان معالجة جميع قواعد الكتابة الخاصة بكل لغة.

## License

Released under the [MIT License](LICENSE).
