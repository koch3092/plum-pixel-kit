# 日期选择（Popover + Calendar）

shadcn 没有单独的日期选择组件：用 `Popover` 包一个 `Calendar`。Plum 下日期面板也是浮起的层（墨线 + 2px 硬投影），选中的日子是主色圆点。

**安装** `npx shadcn add @plum/popover @plum/calendar`

**规则**
- 中文界面给 `Calendar` 传 `locale={zhCN}`（`import { zhCN } from "react-day-picker/locale"`），周一开头。
- 触发器用 `Button variant="outline"`，左边一个日历图标，显示 `2026/10/15`。
- 范围选择用 `mode="range"`；后台的时间范围常用“最近 7 天 / 30 天”，这时用 `ToggleGroup` 比日历更快。
