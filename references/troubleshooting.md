# 常见问题与排查

## 排版问题

| 问题 | 原因 | 解决方案 |
|------|------|----------|
| 卡片背景色在 PDF 中消失 | 未勾选「背景图形」或 `printBackground: false` | 打印时勾选"背景图形"，Puppeteer 设 `printBackground: true` |
| flex 三栏变单列 | PDF 宽度不够 | `max-width` 设 760px，卡片 `min-width` 调小 |
| 表格被截断 | 表格太宽 | 用 `width:100%`，列宽用百分比 |
| 内容在分页处被切断 | 未设分页控制 | 重要块加 `page-break-inside: avoid` |
| 图片不显示 | 外部 URL 网络不通 | 改用 base64 或本地路径 |

## 文字问题

| 问题 | 原因 | 解决方案 |
|------|------|----------|
| 中文字体异常 | 系统缺字体 | font-family 包含 `PingFang SC, Microsoft YaHei, SimHei` |
| emoji 变方块 | PDF 渲染器不支持彩色 emoji | 用文字或 SVG 替代 |
| 行距太紧/太松 | line-height 不当 | 正文 `1.8`，卡片 `1.6` |

## 分页控制

```html
<!-- 防止截断 -->
<div style="page-break-inside: avoid;">重要内容</div>

<!-- 强制分页 -->
<div style="page-break-before: always;"></div>

<!-- 标题不落在页底 -->
<h2 style="page-break-after: avoid;">标题</h2>
```

## PDF 导出检查清单

1. ☐ 浏览器打印时勾选"背景图形"
2. ☐ 纸张设为 A4
3. ☐ 取消页眉页脚
4. ☐ 检查 flex 布局在 PDF 宽度下是否正常
5. ☐ 检查图片是否全部加载（base64 或本地路径）
6. ☐ 检查分页位置是否合理（重要内容未被截断）
7. ☐ 检查中英文字体渲染是否正常
