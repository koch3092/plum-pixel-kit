# Panel（组合组件）

Card 的快捷写法：`<Panel title="快速开始" extra={…}>内容</Panel>`。

**安装** `npx shadcn add @plum/panel` → `components/plum/panel.tsx`

**你要提供**：内容；可选 `title`（16px 粗体，旁边可放 NotePin 或数量徽章）和 `extra`（标题行右端：ToggleGroup、徽章、链接）。`size="lg"`（后台表单和图表，24px）、`flush`（表格贴边）、`shadow="pixel-sm"`（小卡片）。

`Inset`：卡片里的扁平灰块（12px 圆角、14px 字）。
