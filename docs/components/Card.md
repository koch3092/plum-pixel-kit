# Card（和 Panel）

页面的基本积木：纸色底、2px 墨线、16px 圆角、右下 4px 硬投影、20px 内边距；手机上圆角 12px、内边距 12px。

**安装** `npx shadcn add @plum/card`（Panel：`@plum/panel`）

**规则**
- 页面 = base-200 底 + 一组卡片。电脑常见布局：主栏 + 340px 右栏，间距 24px。
- 卡片里不要再套卡片；卡片内的分区用 `Inset`（base-200 扁平块）或 `StatTile`。
- 后台 KPI 这类小卡片用 `className="shadow-pixel-sm"`。
- `Panel`（组合组件）= Card + 标题行（`title`、`extra`），`flush` 让表格贴边，`size="lg"` 是 24px 内边距。
