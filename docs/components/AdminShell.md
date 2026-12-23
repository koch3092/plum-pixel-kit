# AdminShell（配方）

后台外壳：电脑端为深李子紫顶栏 + 深李子紫一体侧栏 + 右下暖纸色内容画布（最宽 1200px）；手机竖屏自动收起左侧固定栏，切换为 48px 深紫顶栏 + 左侧汉堡菜单抽屉（`Sheet`），移动端应急审批与检索不会挤压崩盘。

**安装** `npx shadcn add @plum/admin-shell`

**你要提供**：`mark`（28px 小标识）、`title`、`badges`（“演示数据”）、`right`、`nav`（`key`、`label`、`LineIcon` 名或 lucide 图标、可选 `group` 分组小标题、可选 `badge` 待办角标）、`active`、`onNavigate`、`navFooter`。

**规则**
- 外壳自己管滚动：顶栏和菜单不动，只有内容区滚动。默认 `h-dvh` 铺满视口；嵌进别的页面或预览框时用 `className` 给高度（`h-full`、`h-[640px]`）。里面没有 `sticky` / `fixed`，所以不会“跑出”所在的盒子。
- 顶栏与侧栏连成深李子紫 L 形外框，将右下暖纸工作画布托出；菜单图标使用 `24×24` 线性图标 `LineIcon`（不混用用户端 `8×8` `PixelIcon`）。
- 每一页以 `PageTitle` 开头，内容是 Panel 组成的表单、表格和图表。
- 手机和平板打开后台时，整页只显示 FullscreenNotice：“请使用电脑浏览器打开”。
