<p align="center"><a href="./README.md">简体中文</a> | <b>English</b></p>

# html-to-pdf

One-line summary: this Skill helps you lay out articles, reports, and knowledge-base content as HTML pages optimized for A4 PDF export and KM rich-text pasting.

## What this version can do

- Generate inline-styled HTML articles that can be pasted into KM rich-text editors.
- Provide reusable layout components such as quote blocks, cards, tables, process steps, statistics, and timelines.
- Use fixed reading width and A4 print rules to reduce PDF export layout issues.
- Support both manual browser printing and Puppeteer-based batch export.
- Provide a color system and troubleshooting notes for visual consistency.

## Who it is for

- Users who need better layout for long-form articles, reports, reviews, or knowledge-base posts.
- Users who paste HTML into KM editors and want styles to survive the paste.
- Users who want a quick path to printable PDFs without hand-writing complex HTML and CSS.

## Usage example

Manual workflow:

```bash
cp assets/template.html article.html
```

Edit `article.html`, open it in Chrome, and print to PDF. Recommended print settings:

```text
Paper: A4
Background graphics: on
Headers and footers: off
```

Batch export:

```bash
npm install puppeteer
node scripts/html2pdf.js article.html article.pdf --margin 15 --format A4
```

## Quick start

Install as a Codex Skill:

```bash
git clone https://github.com/hankchn/html-to-pdf.git
mkdir -p ~/.codex/skills/html-to-pdf
cp -R html-to-pdf/{SKILL.md,assets,references,scripts} ~/.codex/skills/html-to-pdf/
```

Restart your Codex session, then ask:

```text
Use html-to-pdf to lay out this article as HTML suitable for PDF export.
```

## Common uses

- Generate a rich-text article that can be pasted into KM.
- Turn a research report into HTML with emphasis cards, comparison tables, and process blocks.
- Export an HTML file to A4 PDF.
- Copy components from `references/components.md` to assemble a custom page.

## Current limitations

- KM compatibility comes first, so inline styles are required and complex frontend interactions are out of scope.
- PDF quality depends on browser print settings, especially the background graphics option.
- Images should use local paths or base64; external images may fail during export.
- This Skill handles layout, not factual verification of the source content.

## Security and privacy

- Do not commit HTML or PDF files that contain internal materials, customer data, or unredacted information.
- Do not place tokens, Cookies, API keys, or personal credentials inside HTML files.
- This repository does not require server-side secrets.

## Technical notes

- `assets/template.html` provides the base page.
- `references/components.md` stores reusable components.
- `references/color-system.md` defines colors and text hierarchy.
- `scripts/html2pdf.js` exports HTML to PDF with Puppeteer.

## Roadmap

- Add more business-report components.
- Add sample HTML and PDF outputs.
- Document compatibility with different KM editors.

## License

[MIT](./LICENSE)

## Contributors

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/hankchn">
        <img src="https://github.com/hankchn.png" width="64" height="64" style="border-radius:50%;" alt="hankchn" />
        <br />
        <sub><b>hankchn</b></sub>
      </a>
      <br />
      <sub>Hank Yang</sub>
    </td>
    <td align="center">
      <a href="https://openai.com/codex">
        <img src="https://github.com/openai.png" width="64" height="64" style="border-radius:50%;" alt="Codex" />
        <br />
        <sub><b>Codex</b></sub>
      </a>
      <br />
      <sub>OpenAI Codex</sub>
    </td>
  </tr>
</table>
