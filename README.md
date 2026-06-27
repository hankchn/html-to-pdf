<p align="center"><b>简体中文</b> | <a href="./README_en.md">English</a></p>

# html-to-pdf

一句话说明：这个 Skill 帮你把文章、报告或知识库内容排成适合 A4 PDF 导出和 KM 富文本粘贴的 HTML 页面。

## 这个版本能做什么

- 生成带内联样式的 HTML 文章，适配 KM 富文本编辑器粘贴。
- 提供引用块、卡片、表格、流程、统计数字、时间线等常用排版组件。
- 使用固定阅读宽度和 A4 打印规则，减少导出 PDF 时的错位。
- 支持浏览器手动打印为 PDF，也支持 Puppeteer 脚本批量导出。
- 提供色彩体系和排查指南，帮助保持视觉一致。

## 适合谁

- 需要把长文、复盘、报告或知识库文章做成更好读版式的人。
- 需要把 HTML 粘贴到 KM 富文本编辑器，同时尽量保留样式的人。
- 想快速生成可打印 PDF，但不想手工写复杂 HTML/CSS 的人。

## 使用示例

手动使用：

```bash
cp assets/template.html article.html
```

编辑 `article.html` 后，用 Chrome 打开并打印为 PDF。打印时建议：

```text
纸张: A4
背景图形: 开启
页眉页脚: 关闭
```

批量导出：

```bash
npm install puppeteer
node scripts/html2pdf.js article.html article.pdf --margin 15 --format A4
```

## 快速开始

安装为 Codex Skill：

```bash
git clone https://github.com/hankchn/html-to-pdf.git
mkdir -p ~/.codex/skills/html-to-pdf
cp -R html-to-pdf/{SKILL.md,assets,references,scripts} ~/.codex/skills/html-to-pdf/
```

重新打开 Codex 会话后，可以直接说：

```text
使用 html-to-pdf，帮我把这篇文章排成适合导出 PDF 的 HTML。
```

## 常见用法

- 生成一篇可粘贴到 KM 的富文本文章。
- 把研究报告改成带重点卡片、对比表和流程块的 HTML。
- 将 HTML 文件导出为 A4 PDF。
- 按 `references/components.md` 复制组件，手动拼装自己的页面。

## 当前限制

- KM 兼容优先，所以要求使用内联样式，不适合复杂前端交互。
- PDF 效果依赖浏览器打印设置，尤其是“背景图形”选项。
- 图片建议使用本地路径或 base64，外链图片在导出时可能失败。
- 这个 Skill 负责 HTML/PDF 排版，不负责内容事实核查。

## 安全与隐私说明

- 不要把包含内部资料、客户信息或未脱敏数据的 HTML/PDF 提交到公开仓库。
- 不要在 HTML 中写入 token、Cookie、API key 或个人凭证。
- 本仓库不需要任何服务端密钥。

## 技术实现

- `assets/template.html` 提供基础页面骨架。
- `references/components.md` 保存可复制组件。
- `references/color-system.md` 定义颜色和文本层级。
- `scripts/html2pdf.js` 使用 Puppeteer 将 HTML 导出为 PDF。

## Roadmap

- 增加更多业务报告组件。
- 增加示例 HTML 和 PDF 输出样张。
- 补充不同 KM 编辑器的兼容性说明。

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
