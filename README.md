<p align="center"><b>简体中文</b> | <a href="./README_en.md">English</a></p>

# 📄 HTML to PDF Skill

> CodeBuddy Skill — 生成杂志级排版的 HTML 文章，适配 A4 PDF 导出和 KM 富文本编辑器粘贴。

## ✨ 功能特性

- 🎨 **内联样式组件库** — 10+ 种开箱即用的 HTML 组件（引用块、三栏卡片、时间线、统计数字等）
- 📐 **A4 优化排版** — 760px 黄金宽度，自动分页控制
- 🎯 **KM 兼容** — 纯内联样式，直接粘贴到 KM 富文本编辑器无损显示
- 🖨️ **一键导出 PDF** — 支持浏览器打印和 Puppeteer 自动化导出
- 🌈 **设计色彩体系** — 5 种品牌色 + 完整的文字色阶规范

## 📁 项目结构

```
html-to-pdf/
├── SKILL.md              # Skill 主配置（触发词、核心规则、工作流）
├── assets/
│   └── template.html     # HTML 基础模板
├── references/
│   ├── components.md     # 组件库速查手册
│   ├── color-system.md   # 色彩体系规范
│   └── troubleshooting.md # 常见问题排查
└── scripts/
    └── html2pdf.js       # Puppeteer PDF 导出脚本
```

## 🚀 快速开始

### 作为 CodeBuddy Skill 使用

将本项目作为 Skill 导入 CodeBuddy，之后对 AI 说：

- "写一篇文章"
- "生成 HTML 报告"
- "做一个 PDF 文档"
- "KM 文章排版"

AI 会自动使用本 Skill 的模板和组件生成精美排版的 HTML。

### 手动使用

1. 复制 `assets/template.html` 作为起点
2. 参考 `references/components.md` 挑选需要的组件
3. 浏览器打开 HTML 预览效果
4. 打印为 PDF（记得勾选「背景图形」）

### Puppeteer 自动导出

```bash
# 安装依赖
npm install puppeteer

# 转换
node scripts/html2pdf.js input.html output.pdf

# 自定义参数
node scripts/html2pdf.js input.html output.pdf --margin 15 --format A4
```

## 🎨 色彩体系

| 角色 | 色值 | 用途 |
|------|------|------|
| 🔵 蓝色 | `#3b7dd8` | 知识 / 理论 / 第一步 |
| 🟠 橙色 | `#e8913a` | 品牌强调 / 核心观点 |
| 🟢 绿色 | `#2a9d6e` | 实践 / 结果 / 正面数据 |
| 🟣 紫色 | `#7c5cbf` | 扩展 / 高级能力 |
| 🔴 红色 | `#d94f3b` | 对比中的旧方式 / 痛点 |

## 📋 PDF 导出检查清单

- [x] 浏览器打印时勾选「背景图形」
- [x] 纸张设为 A4
- [x] 取消页眉页脚
- [x] 检查 flex 布局在 PDF 宽度下正常
- [x] 图片使用 base64 或本地路径
- [x] 重要内容添加 `page-break-inside: avoid`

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
