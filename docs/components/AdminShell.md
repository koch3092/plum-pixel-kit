# AdminShell（配方）

后台外壳：深紫顶栏（标识、产品名、徽章、右侧身份切换）、浅色直角菜单（当前项主色）、内容区最宽 1200px。只做电脑版。

**安装** `npx shadcn add @plum/admin-shell`

**你要提供**：`mark`（28px 小标识）、`title`、`badges`（“演示数据”）、`right`、`nav`（key、label、LineIcon 名或 lucide 图标）、`active`、`onNavigate`、`navFooter`。

**规则**
- 菜单项是直角的（后台更像工具，和用户端的圆角导航区分开）。
- 每一页以 `PageTitle` 开头，内容是 Panel 组成的表单、表格和图表。
- 手机和平板打开后台时，整页只显示 FullscreenNotice：“请使用电脑浏览器打开”。
