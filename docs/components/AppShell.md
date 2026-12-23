# AppShell（配方）

用户端外壳：电脑上是深紫侧栏（shadcn Sidebar）+ 64px 顶栏 + 滚动内容区，最小宽度 1180px；手机竖屏上是 48px 吸顶标题栏 + 内容 + 底部标签栏。页面内容不用改。

**安装** `npx shadcn add @plum/app-shell` → `components/recipes/app-shell.tsx`（配方是起点：拷进来以后按你的产品改）

**你要提供**：`nav`（key、label、PixelIcon 名、可选 `menu`——当前项下面展开）、`tabs`（手机标签栏 3–5 个）、`active`、`onNavigate(key, sub?)`、`title`、`brand`、`me`、`right`（电脑顶栏右端：LiveChip、个人ID、好友、`UserChip`）、`mobileRight`（最多三个小控件）、`onBack`（手机二级页的“‹”）、`withActionBar`。

**规则**
- 外壳自己管滚动：电脑版深紫侧栏和顶栏不动，只有内容区滚动；默认 `h-dvh` 铺满视口，嵌进预览框或别的容器时用 `className` 给高度（如 `h-[520px]`），侧栏、顶栏和手机底部 `TabBar` 都会严格待在框内，不会溢出遮挡外层页面。
- 侧栏当前项主色 + 小硬投影；悬停变深一档。
- `layout="auto"` 按手机竖屏的媒体查询切换；预览里用 `layout="mobile"` + `DeviceFrame`。
- 手机横屏不在这里处理——见 FullscreenNotice。
