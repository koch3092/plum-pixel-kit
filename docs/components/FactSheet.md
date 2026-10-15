# FactSheet · PageTitle

**安装** `npx shadcn add @plum/fact-sheet`

**PageTitle**：后台页面的标题：粉色像素方块、24px 粗体、权限徽章（全量 · 可导出）、一句这页做什么、一行当前身份。

**FactSheet**：详情顶部的灰色事实表（两列“标签 / 值”，base-200 底，16px 圆角）。若干 `<Fact label="…">值</Fact>`，长文本 `wide` 跨两列。标签 12px 淡色，值 14px；人名用 `CellStack` 带上 UID；状态用徽章。放在纸色的卡片或弹窗里，不要直接放在页面底上。
