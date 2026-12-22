# Pixel icons (60 个 8×8 像素图标)

8×8 像素格画成的单色图标：用户端的导航（电脑侧栏、手机标签栏、顶栏操作）和功能按钮统一用它，无需在用户端混用矢量图标。

- 文件里的墨色是 `neutral`（#291334），`<img>` 不能改色。代码里用 `PixelIcon` 组件：它画在 `currentColor` 上，跟着文字变色（侧栏里是 `neutral-content`，当前项是 `primary-content`）。
- 只按 8 的整数倍显示：16px（标准）、24px、32px，全屏选择卡里 56px。别用 18px、20px 这类非整数倍尺寸，像素会糊。
- **内置 60 个图标分类清单**：
  - **导航与方向（16）**：`home`、`dashboard`、`compass`、`search`、`menu`、`grid`、`arrow-left`、`arrow-right`、`arrow-up`、`arrow-down`、`external`、`login`、`logout`、`person`、`friends`、`gear`
  - **常用操作（13）**：`plus`、`minus`、`check`、`close`、`edit`、`trash`、`copy`、`share`、`download`、`upload`、`filter`、`refresh`、`replay`
  - **状态、情感与游戏化（12）**：`target`、`puzzle`、`bell`、`heart`、`star`、`trophy`、`flame`、`bolt`、`sparkles`、`info`、`warning`、`flag`
  - **时间、文件与数据（11）**：`book`、`clock`、`calendar`、`folder`、`file`、`tag`、`bookmark`、`image`、`list`、`chart`、`code`
  - **通讯、媒体与安全（8）**：`chat`、`mail`、`send`、`play`、`pause`、`volume`、`lock`、`eye`
- 画新图标照同一个语法：8×8、单色、实心像素、无描边、无抗锯齿（`shape-rendering: crispEdges`），在 `PIXEL_ICONS` 里加一行行 `#` 和 `.` 即可。
