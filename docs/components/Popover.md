# Popover · Tooltip

**安装** `npx shadcn add @plum/popover @plum/tooltip`

**Popover**：点开的小卡片（墨线 + 2px 硬投影），放规则说明、筛选条件、日历。

**Tooltip**：悬停或聚焦时的深紫小气泡，浅紫字、4px 圆角、小尖角。只放补充信息——触屏上没有悬停，必须知道的事写在页面上。后台的禁用按钮把“为什么不能用”放在 tooltip 里。

整个应用外面放一个 `TooltipProvider`。
