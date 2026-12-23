# StatusBlock（状态与异常页配方）

覆盖 `404`（页面未找到）、`403`（访问受限）、`500`（服务异常）、`maintenance`（计划内维护）与 `empty`（全新空工作区）五种预设的整页状态模板，内置后端 `PATH` + `TRACE` 追踪号一键复制条。

**安装** `npx shadcn add @plum/status-page` → `components/recipes/status-page.tsx`

**你要提供**
- `kind`：`"404"` | `"403"` | `"500"` | `"maintenance"` | `"empty"`（自动匹配像素画徽章、状态码、现状说明与恢复按钮文案）。
- `title` / `description` / `code`：需要自定义文案或状态码时覆盖预设。
- `pathLabel` / `traceId`：传入当前请求路径或网关 `trace_id`（例如 `"req_9f3a2c81"`），卡片内自动显示等宽诊断条与“复制”小按钮，方便用户把报错追踪号发给后端排查。
- `primaryAction` / `secondaryAction`：主恢复动作（主色按钮）与备选退路（暖灰 `secondary` 按钮）。

**规则**
- 先说现状，再给下一步退路：主按钮永远是可立即执行的恢复动作（返回首页、重新加载、创建第一个项目）。
