<p align="center"><a href="./README.md">简体中文</a> | <b>English</b></p>

# 📄 HTML to PDF Skill

> CodeBuddy Skill — Generate magazine-quality HTML articles optimized for A4 PDF export and KM rich-text editor pasting.

## ✨ Features

- 🎨 **Inline-style Component Library** — 10+ ready-to-use HTML components (quote blocks, 3-column cards, timelines, stats cards, etc.)
- 📐 **A4-optimized Layout** — 760px golden width with automatic page break control
- 🎯 **KM Compatible** — Pure inline styles, paste directly into KM rich-text editors without loss
- 🖨️ **One-click PDF Export** — Supports browser print and Puppeteer automation
- 🌈 **Design Color System** — 5 brand colors + complete text hierarchy specification

## 📁 Project Structure

```
html-to-pdf/
├── SKILL.md              # Skill configuration (triggers, rules, workflow)
├── assets/
│   └── template.html     # HTML base template
├── references/
│   ├── components.md     # Component library reference
│   ├── color-system.md   # Color system specification
│   └── troubleshooting.md # Troubleshooting guide
└── scripts/
    └── html2pdf.js       # Puppeteer PDF export script
```

## 🚀 Quick Start

### As a CodeBuddy Skill

Import this project as a Skill into CodeBuddy, then tell the AI:

- "Write an article"
- "Generate an HTML report"
- "Create a PDF document"
- "Format for KM publishing"

The AI will automatically use templates and components from this Skill to produce beautifully formatted HTML.

### Manual Usage

1. Copy `assets/template.html` as your starting point
2. Pick components from `references/components.md`
3. Open the HTML in a browser to preview
4. Print to PDF (remember to check "Background graphics")

### Puppeteer Automation

```bash
# Install dependencies
npm install puppeteer

# Convert
node scripts/html2pdf.js input.html output.pdf

# Custom parameters
node scripts/html2pdf.js input.html output.pdf --margin 15 --format A4
```

## 🎨 Color System

| Role | Color | Usage |
|------|-------|-------|
| 🔵 Blue | `#3b7dd8` | Knowledge / Theory / First steps |
| 🟠 Orange | `#e8913a` | Brand emphasis / Key insights |
| 🟢 Green | `#2a9d6e` | Practice / Results / Positive data |
| 🟣 Purple | `#7c5cbf` | Extension / Advanced capabilities |
| 🔴 Red | `#d94f3b` | Old way contrast / Pain points |

## 📋 PDF Export Checklist

- [x] Check "Background graphics" in browser print dialog
- [x] Paper size: A4
- [x] Disable headers/footers
- [x] Verify flex layouts render correctly at PDF width
- [x] Images use base64 or local paths
- [x] Important blocks have `page-break-inside: avoid`

## 📝 License

[MIT](./LICENSE)

## Contributors

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/hankchn">
        <img src="https://github.com/hankchn.png" width="64" height="64" style="border-radius:50%;" alt="hankchn"/>
        <br />
        <sub><b>hankchn</b></sub>
      </a>
      <br />
      <sub>Hank Yang</sub>
    </td>
    <td align="center">
      <a href="https://claude.ai">
        <img src="https://avatars.githubusercontent.com/u/76263028?s=200" width="64" height="64" style="border-radius:50%;" alt="Claude"/>
        <br />
        <sub><b>Claude</b></sub>
      </a>
      <br />
      <sub>Anthropic AI</sub>
    </td>
  </tr>
</table>
