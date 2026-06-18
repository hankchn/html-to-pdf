# HTML 组件速查

可直接复制使用的 inline-style HTML 组件，所有组件已适配 PDF 导出和 KM 粘贴。

## 目录

- [引用块 / 导语](#引用块)
- [章节导航标签](#章节导航)
- [三栏卡片](#三栏卡片)
- [概念卡片带 emoji](#概念卡片)
- [左边框强调块](#左边框强调块)
- [流程步骤胶囊](#流程步骤)
- [数据对比表格](#对比表格)
- [统计数字卡片](#统计数字)
- [时间线](#时间线)
- [Checklist 列表](#checklist)

---

## 引用块

橙色导语：
```html
<blockquote style="border-left:3px solid #e8913a; background:#fdf8f3; padding:14px 20px; margin:20px 0; border-radius:0 6px 6px 0; font-size:15px; color:#555;">
  <strong style="color:#e8913a;">核心观点：</strong>正文内容...
</blockquote>
```

蓝色知识块：
```html
<blockquote style="border-left:3px solid #3b7dd8; background:#f5f8ff; padding:14px 20px; margin:20px 0; border-radius:0 6px 6px 0; font-size:15px; color:#555;">
  <strong style="color:#3b7dd8;">💡 知识点：</strong>正文内容...
</blockquote>
```

绿色成果块：
```html
<blockquote style="border-left:3px solid #2a9d6e; background:#f0f7f2; padding:14px 20px; margin:20px 0; border-radius:0 6px 6px 0; font-size:15px; color:#555;">
  <strong style="color:#2a9d6e;">✅ 成果：</strong>正文内容...
</blockquote>
```

---

## 章节导航

```html
<div style="background:#fafaf9; padding:14px 18px; border-radius:8px; margin:18px 0; display:flex; flex-wrap:wrap; gap:8px;">
  <span style="font-size:11px; border:1px solid #eae8e4; border-radius:12px; padding:3px 12px; background:#fff; color:#555;">
    <span style="font-weight:800; color:#e8913a;">一</span> 章节名
  </span>
  <span style="font-size:11px; border:1px solid #eae8e4; border-radius:12px; padding:3px 12px; background:#fff; color:#555;">
    <span style="font-weight:800; color:#3b7dd8;">二</span> 章节名
  </span>
</div>
```

---

## 三栏卡片

```html
<div style="display:flex; gap:16px; margin:24px 0; page-break-inside:avoid;">
  <div style="flex:1; background:#f5f8ff; border:1px solid #d4e2f7; border-radius:8px; padding:18px 16px; text-align:center;">
    <div style="font-size:28px; font-weight:900; color:#3b7dd8;">标题</div>
    <div style="font-size:13px; color:#555; margin-top:6px;">描述文字</div>
  </div>
  <div style="flex:1; background:#fff8f0; border:1px solid #f0dcc8; border-radius:8px; padding:18px 16px; text-align:center;">
    <div style="font-size:28px; font-weight:900; color:#e8913a;">标题</div>
    <div style="font-size:13px; color:#555; margin-top:6px;">描述文字</div>
  </div>
  <div style="flex:1; background:#f0f7f2; border:1px solid #c8e6d0; border-radius:8px; padding:18px 16px; text-align:center;">
    <div style="font-size:28px; font-weight:900; color:#2a9d6e;">标题</div>
    <div style="font-size:13px; color:#555; margin-top:6px;">描述文字</div>
  </div>
</div>
```

---

## 概念卡片

带 emoji 的自适应卡片，min-width 确保不会太窄：
```html
<div style="display:flex; gap:12px; margin:24px 0; flex-wrap:wrap; page-break-inside:avoid;">
  <div style="flex:1; min-width:200px; background:#f5f8ff; border:1px solid #d4e2f7; border-radius:8px; padding:16px 14px;">
    <div style="font-size:14px; font-weight:bold; color:#3b7dd8; margin-bottom:8px;">🔤 概念名</div>
    <div style="font-size:13px; color:#555; line-height:1.6;">解释文字...</div>
  </div>
  <div style="flex:1; min-width:200px; background:#fff8f0; border:1px solid #f0dcc8; border-radius:8px; padding:16px 14px;">
    <div style="font-size:14px; font-weight:bold; color:#e8913a; margin-bottom:8px;">⚡ 概念名</div>
    <div style="font-size:13px; color:#555; line-height:1.6;">解释文字...</div>
  </div>
</div>
```

---

## 左边框强调块

```html
<div style="background:#f5f8ff; border:1px solid #d4e2f7; border-left:4px solid #3b7dd8; border-radius:8px; padding:16px 20px; margin:16px 0; page-break-inside:avoid;">
  <div style="font-size:15px; font-weight:bold; color:#1a1a1a;">标题</div>
  <p style="font-size:14px; color:#555; line-height:1.7; margin:8px 0 0 0;">正文内容...</p>
</div>
```

---

## 流程步骤

胶囊标签 + 箭头：
```html
<div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:16px 0;">
  <span style="font-size:11px; border:1px solid #d4e2f7; border-radius:12px; padding:3px 12px; background:#f5f8ff; color:#3b7dd8;">
    <span style="font-weight:800;">①</span> 步骤一
  </span>
  <span style="font-size:11px; color:#888;">→</span>
  <span style="font-size:11px; border:1px solid #f0dcc8; border-radius:12px; padding:3px 12px; background:#fff8f0; color:#e8913a;">
    <span style="font-weight:800;">②</span> 步骤二
  </span>
  <span style="font-size:11px; color:#888;">→</span>
  <span style="font-size:11px; border:1px solid #c8e6d0; border-radius:12px; padding:3px 12px; background:#f0f7f2; color:#2a9d6e;">
    <span style="font-weight:800;">③</span> 步骤三
  </span>
</div>
```

---

## 对比表格

```html
<table style="width:100%; border-collapse:collapse; margin:20px 0; font-size:14px; page-break-inside:avoid;">
  <thead>
    <tr>
      <th style="background:#fdf2f0; color:#d94f3b; padding:10px 16px; text-align:left; font-size:12px; border:1px solid #e0e0e0;">
        ⏱️ 旧方式
      </th>
      <th style="background:#f0f7f2; color:#2a9d6e; padding:10px 16px; text-align:left; font-size:12px; border:1px solid #e0e0e0;">
        🤖 新方式
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px 16px; border:1px solid #e0e0e0;">旧做法描述</td>
      <td style="padding:10px 16px; border:1px solid #e0e0e0;">新做法描述</td>
    </tr>
  </tbody>
</table>
```

---

## 统计数字

大字号数据展示卡片：
```html
<div style="display:flex; gap:16px; margin:24px 0; page-break-inside:avoid;">
  <div style="flex:1; background:linear-gradient(135deg,#f5f8ff,#e8f0fe); border-radius:12px; padding:24px 16px; text-align:center;">
    <div style="font-size:36px; font-weight:900; color:#3b7dd8;">85%</div>
    <div style="font-size:13px; color:#555; margin-top:4px;">指标说明</div>
  </div>
  <div style="flex:1; background:linear-gradient(135deg,#fff8f0,#fdebd0); border-radius:12px; padding:24px 16px; text-align:center;">
    <div style="font-size:36px; font-weight:900; color:#e8913a;">3x</div>
    <div style="font-size:13px; color:#555; margin-top:4px;">指标说明</div>
  </div>
</div>
```

---

## 时间线

```html
<div style="margin:20px 0; padding-left:20px; border-left:2px solid #d4e2f7;">
  <div style="margin-bottom:20px; position:relative;">
    <div style="position:absolute; left:-27px; top:2px; width:12px; height:12px; background:#3b7dd8; border-radius:50; border:2px solid #fff;"></div>
    <div style="font-size:12px; color:#3b7dd8; font-weight:700;">阶段一</div>
    <div style="font-size:14px; color:#333; margin-top:4px;">描述内容...</div>
  </div>
  <div style="margin-bottom:20px; position:relative;">
    <div style="position:absolute; left:-27px; top:2px; width:12px; height:12px; background:#e8913a; border-radius:50; border:2px solid #fff;"></div>
    <div style="font-size:12px; color:#e8913a; font-weight:700;">阶段二</div>
    <div style="font-size:14px; color:#333; margin-top:4px;">描述内容...</div>
  </div>
</div>
```

---

## Checklist

```html
<div style="background:#fafaf9; border-radius:8px; padding:16px 20px; margin:16px 0;">
  <div style="font-size:14px; color:#333; margin-bottom:8px;">
    <span style="color:#2a9d6e; margin-right:6px;">✅</span> 已完成事项
  </div>
  <div style="font-size:14px; color:#333; margin-bottom:8px;">
    <span style="color:#2a9d6e; margin-right:6px;">✅</span> 已完成事项
  </div>
  <div style="font-size:14px; color:#888; margin-bottom:8px;">
    <span style="color:#ccc; margin-right:6px;">⬜</span> 待完成事项
  </div>
</div>
```
