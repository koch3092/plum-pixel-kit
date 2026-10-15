# DropdownMenu

点开的菜单：浮起的层（墨线 + 2px 硬投影 + 12px 圆角），每行 36px、12px 圆角、悬停 base-200 底，危险项红字。

**安装** `npx shadcn add @plum/dropdown-menu`

**规则**
- 菜单里放动作，不放“地方”（导航放侧栏或标签栏）。
- 第一行可以用 `DropdownMenuLabel` 写清楚是谁的菜单（“早睡早起 · ID 90880695”）；危险项放最后、用分隔线隔开。
- 触发器写法：Base UI `render={<Button …/>}`，Radix `asChild` 包住 Button。
