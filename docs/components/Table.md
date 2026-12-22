# Table

shadcn 的表格：表头 12px 粗体大写、base-200 底；正文 14px；单元格 16px 内边距；行之间 base-200 细线；悬停行微微变灰。

**安装** `npx shadcn add @plum/table`

**规则**
- 放在 `Panel flush` 里，表格贴边、卡片裁圆角。
- 两行单元格用 `CellStack`：名字在上、等宽 UID 在下，或日期在上、时间在下。
- 状态用 `StatusDot`（点 + 文字）或 Badge；数字列加 `tabular-nums`。
- 单元格默认不换行；宽表外层本身可以横向滚动。
