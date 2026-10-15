# Pixel icons

8×8 像素格画成的单色图标：用户端的导航（电脑侧栏、手机标签栏、顶栏的“好友”按钮）和小功能按钮用它。

- 文件里的墨色是 `neutral`（#291334），`<img>` 不能改色。代码里用 `PixelIcon` 组件：它画在 `currentColor` 上，跟着文字变色（侧栏里是 `neutral-content`，当前项是 `primary-content`）。
- 只按 8 的整数倍显示：16px（标准）、24px、32px，全屏选择卡里 56px。别用 18px、20px 这类非整数倍尺寸，像素会糊。
- 含义：`dashboard` 首页/看板 · `puzzle` 挑战/扩展 · `target` 目标 · `grid` 计划/布局 · `replay` 回顾/历史 · `person` 我的 · `friends` 好友 · `login` 登录 · `gear` 设置 · `book` 说明。
- 画新图标照同一个语法：8×8、单色、实心像素、无描边、无抗锯齿（`shape-rendering: crispEdges`），在 `PIXEL_ICONS` 里加一行行 `#` 和 `.` 即可。
