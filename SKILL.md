---
name: html-to-pdf
description: Generate magazine-quality HTML articles optimized for PDF export and KM publishing. Use when the user asks to create articles, reports, or documents that need rich visual formatting (cards, tables, color-coded sections, data visualization) AND will be exported as PDF or pasted into KM rich-text editors. Triggers on requests like "写一篇文章", "生成 HTML 报告", "做一个 PDF 文档", "KM 文章排版", "HTML 转 PDF", or when the user wants visually polished document output beyond plain Markdown.
---

# HTML to PDF

Generate richly-formatted HTML articles optimized for A4 PDF export and KM rich-text editor pasting.

## Base Directory

The base directory for this skill is: `{SKILL_DIR}`

## Core Rules

All generated HTML MUST follow these rules — violations break PDF export or KM compatibility:

1. **Inline styles only** — no `<style>` blocks, no `class`/`id`. KM strips them.
2. **Outer container**: `max-width:760px; margin:0 auto` — A4 golden width.
3. **Font stack**: `-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei',Roboto,sans-serif`
4. **All headings**: add `border:none` — KM adds underlines by default.
5. **Text defaults**: `font-size:15px; line-height:1.8; color:#333`
6. **Images**: use base64 or local paths, never external URLs.
7. **No JavaScript** — PDF renderers don't execute JS.
8. **Key blocks**: add `page-break-inside:avoid` on cards, tables, and important sections.

## Color System

Read `references/color-system.md` for the full palette. Quick reference:

| Role | Color | Background | Border |
|------|-------|------------|--------|
| Blue (knowledge) | `#3b7dd8` | `#f5f8ff` | `#d4e2f7` |
| Orange (emphasis) | `#e8913a` | `#fdf8f3` | `#f0dcc8` |
| Green (results) | `#2a9d6e` | `#f0f7f2` | `#c8e6d0` |
| Purple (advanced) | `#7c5cbf` | `#f5f0fa` | `#d9cef0` |
| Red (pain/old) | `#d94f3b` | `#fdf2f0` | `#f0c8c2` |
| Neutral | — | `#fafaf9` | `#eae8e4` |

Text hierarchy: `#1a1a1a` (h1-h3) → `#333` (body) → `#555` (card text) → `#888` (sub) → `#999` (weak)

## Workflow

1. **Understand content** — Confirm the article topic, audience, and key sections.
2. **Start from template** — Copy `assets/template.html` as the base, replace `{{TITLE}}`, `{{SUBTITLE}}`, `{{INTRO}}`.
3. **Build section by section** — For each section, pick appropriate components from `references/components.md`:
   - Quote blocks for key insights
   - Card layouts for parallel concepts
   - Tables for comparisons / data
   - Step capsules for processes
   - Stats cards for metrics
4. **Preview** — Open the HTML in a browser to verify layout.
5. **Export** — Use Chrome Print → Save as PDF (A4, check "Background graphics") or run `scripts/html2pdf.js`.

## Component Library

Read `references/components.md` for copy-paste ready components:

- Quote blocks (orange/blue/green variants)
- Chapter navigation pills
- 3-column cards
- Concept cards with emoji
- Left-border emphasis blocks
- Process step capsules with arrows
- Before/after comparison tables
- Statistics number cards
- Timeline
- Checklist

## PDF Export

### Browser Print (Recommended)

Chrome → Cmd+P → Save as PDF:
- Paper: **A4**
- Margins: **Default** or **Minimum**
- **☑ Background graphics** ← CRITICAL, or all colors disappear
- Uncheck headers/footers

### Puppeteer (Batch/Automation)

Run `scripts/html2pdf.js`:
```bash
node {SKILL_DIR}/scripts/html2pdf.js input.html output.pdf
```
Prerequisites: `npm install puppeteer`

## Troubleshooting

Read `references/troubleshooting.md` when PDF output looks wrong. Most common issues:
- Missing background colors → forgot "Background graphics" checkbox
- Broken flex layout → content too wide for 760px
- Content cut at page break → missing `page-break-inside:avoid`
