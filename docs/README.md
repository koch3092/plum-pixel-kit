这篇文档汇总了 Plum Pixel 的具体设计数值（颜色、字号、控件尺寸、圆角、阴影）和组件选型表，供写页面或改样式时随时查阅。文档里的示例文字来自一个虚构的专注打卡应用「小行星」。

## 整体分层

所有颜色、字号和圆角只在 `tokens.json` 里定义一次，再通过构建脚本编译到不同的组件方案里。日常新项目直接用 shadcn 版；老的 Ant Design 项目可以用 antd 适配器。

| 层 | 作用 | 位置 |
|---|---|---|
| 1. 基础数值 | 颜色、字号、间距、圆角、阴影对应的 `--pp-*` CSS 变量 | `tokens.json` → `tokens.css` |
| 2. 主题预设 | 把 shadcn 的 `--primary`、`--background` 等语义变量指向 `--pp-*`，附带 `mobile:` 手机变体和 `pp-stat` 等字号类名 | `init.json`（新项目 `create --preset`，老项目 `apply`） |
| 3. 组件样式 | 把 shadcn 基础组件改成胶囊圆角、深紫描边、实心硬阴影，以及电脑 40px / 手机 48px 高度 | `adapters/shadcn/plum.css`，编译进每个组件 |
| 4. 组件补丁 | 补上样式表改不到的细节（选中页签填色、禁用按钮灰底、新增 `ink` / `cream` 按钮变体和多种状态徽章） | `adapters/shadcn/codemods.ts` |
| 5. 扩展组件 | shadcn 自带组件里没有的常用件：Panel、OptionCard、StatTile、NumberStepper、Rating、TagInput、Dropzone、60 个像素图标和头像、轻量图表等 | `@plum/<名字>` → `components/plum/` |
| 6. 整页模板 | 前台框架 `AppShell`、后台框架 `AdminShell`，以及登录注册 `AuthBlock`、设置页 `SettingsBlock`、后台成员管理 `AdminCrudBlock`、异常状态页 `StatusBlock` | `@plum/<名字>` → `components/recipes/` |

- **shadcn 项目**：跑 `npx shadcn create … --preset <init.json>` 初始化，再跑 `npx shadcn add @plum/starter --overwrite` 装入常用基础组件和全部扩展组件。Base UI 和 Radix 都支持。
- **Ant Design 6 项目**：用 `<PlumAntd>` 包住应用（`adapters/antd`，详见 `antd.md`），不支持 shadcn 版的扩展组件与整页模板。
- **纯 Tailwind / CSS**：引入 `tokens.css` + `adapters/tailwind-v4.css`，直接写类名或 `var(--pp-*)`。

## 四个基本规矩（为什么长这样）

遇到文档没写细的场景，按这四条判断就行：

| 规矩 | 原因 | 落到界面上的做法 |
|---|---|---|
| **深紫描边画轮廓，颜色只区分用途** | 浅青（`pp-primary`）、奶油黄（`pp-cream`）和暖白纸底（`pp-base-100`）对比度只有 1.2–1.9:1，单靠底色分不清边界。统一用 2px 深紫描边勾出轮廓后，底色就可以安心用来区分主次和状态。 | 卡片、弹窗、带框按钮、选中的选项卡片、头像框都带 2px 深紫描边；未选中的选项卡片只留淡灰边（`pp-base-300`）。 |
| **实心硬阴影用来区分层级** | 右下角不模糊的实心阴影不是为了拟真光影，只是标明“这一块浮在上面”，所以只留两档，不叠多层。 | `pp-shadow-pixel`（4px）：面板、弹窗、大入口卡、大号主按钮、浮动提醒条。`pp-shadow-pixel-sm`（2px）：常规带框按钮、选中的选项卡片、KPI 卡、顶部轻提示。嵌在卡片里的灰底块和无框 `ghost` 按钮不加阴影。 |
| **像素只做点缀，正文照常好读** | 像素元素很有辨识度，但满屏像素字看久了累眼。把像素控制在图标、头像和硬阴影上，文字阅读体验完全不受影响。 | 正文一律用系统黑体（苹方、微软雅黑）；圆角从 8px 到胶囊形正常过渡；像素图标按 8 的整数倍放大保持清晰。 |
| **电脑和手机共用组件，自动换尺寸和外壳** | 电脑靠鼠标点、横向空间宽；手机竖屏靠拇指点、横向窄。组件不用重写两套，靠外壳和样式变体自动切换。 | 默认控件在电脑上高 40px，在手机竖屏自动变 48px；`AppShell` 在电脑上是左栏 + 顶栏，在手机上变顶栏 + 底部标签栏；`Dialog` 在手机上自动贴底弹出。 |

## 文案习惯

- **短句直说，少绕弯子。** 导航用简洁名词（专注、挑战、回顾、设置），按钮用具体动词开头（开始专注、添加成员、保存角色、清空筛选），控制在 2–6 个字，尽量别只写含糊的“确定”“提交”。
- **状态尽量带数字。** 比如“剩 12:34”“共 12 条 · 第 1–8 条”“达成率 83.6%”。没有数据时统一写“—”。
- **用“·”连接并列短信息。** 比如“番茄钟 · 25 分钟”“早睡早起 · 熟练”。
- **危险操作先说清后果。** 比如“停用后无法登录，已有数据和操作记录保留，随时可以在「已停用」里恢复。”确认按钮写具体动作（“停用”“确认清除”）。
- **报错和空状态先说现状，再给退路。** 空状态：“没有找到成员。换一个关键词或角色再查。”报错：“验证码已过期，请重新获取。”
- **界面文案里不放 emoji，也少用感叹号。** 数字和英文单位之间留一个空格，如“42 ms”“84.2 GB”。
- **写死的示例数字标上“演示”。** 静态假数据旁放一枚琥珀色 `accent` 的“演示”徽章；原型里还没定死规则的地方可以钉一个 `NotePin` 批注。

## 颜色

目前只有一套浅色配色（基于 daisyUI cupcake 调校）。所有变量都带 `--pp-` 前缀，避免和项目里其他样式库撞名。平时写代码用语义类名或 `var(--pp-*)`，不要直接写 `#hex`。

| 用途 | 变量名 | 常见位置 | 搭配字色与对比度 |
|---|---|---|---|
| 页面底色 | `pp-base-200` | 页面 `body`、卡片内嵌灰块、表头、页签底槽 | `pp-base-content` (14.2:1) |
| 纸面底色 | `pp-base-100` | 面板卡片、弹窗、顶栏、底部标签栏、输入框 | `pp-base-content` (15.9:1) |
| 深紫墨色 | `pp-neutral` | 2px 描边、实心硬阴影、侧边导航栏与后台顶栏、`ink` 深紫按钮 | `pp-neutral-content` (9.4:1) |
| 主色青 | `pp-primary` | 每屏唯一的主按钮、当前选中的导航项与页签、开启的开关 | `pp-primary-content` (6.2:1) |
| 选中浅青 | `pp-primary-soft` | 被选中的选项卡片底色（搭配 2px 描边与 2px 阴影） | `pp-base-content` |
| 装饰粉 | `pp-secondary` | 角色徽章、后台标题前的小方块、最高等级徽章 | `pp-secondary-content` (7.6:1) |
| 琥珀黄 | `pp-accent` | “演示”徽章、搜索命中文字高亮 | `pp-accent-content` (7.4:1) |
| 奶油黄 | `pp-cream` | 正在进行中的提醒：顶栏 `LiveChip`、待审核提示条、浮动提醒 | `pp-base-content` (14.9:1) |
| 状态色 | `pp-info` / `pp-success` / `pp-warning` / `pp-error` | 权限与状态徽章、在线圆点、错误提示框、危险按钮 | 对应的 `pp-*-content` (约 7:1) |

- **次要说明文字**用 `pp-ink-muted`（70% 深紫，6.2:1）；12px 辅助小字用 `pp-ink-subtle`（60% 深紫，4.45:1，长段落建议用 `pp-ink-muted`）。
- **别拿 `pp-primary`、`pp-secondary`、`pp-error` 直接当白底上的正文颜色**——它们是浅粉彩色，在白底上对比度太低，表单报错红字请用专门调深过的 `pp-error-text`（4.5:1）。

## 字体与字号

不加载外部网络字体，直接用系统字体栈：`--font-pp-sans`（system-ui → 苹方 → 微软雅黑 → Noto Sans SC）；UID、验证码、时间和路径用等宽字体 `--font-pp-mono`。

| 用途 | 类名与规格 | 常见位置 |
|---|---|---|
| 统计大数字 | `pp-stat` 30/36 900 | 统计块、KPI 卡（窄容器内会自动按比例缩小防折行） |
| 首页问候语 | `pp-greeting` 24/32 900 | 首页首行大标题 |
| 页面标题 | `pp-page-title` 20/28 900（手机 `pp-page-title-mobile` 18/28） | 应用顶栏 |
| 后台页标题 | `pp-admin-title` 24/32 700 | `PageTitle` |
| 卡片 / 弹窗标题 | `pp-tile-title` 18/28 900、`pp-dialog-title` 18/28 700 | 大入口卡、模态框 |
| 面板小标题 | `pp-section-title` 16/24 700 | `Panel` 头部 |
| 正文 | `pp-body` 16/24、`pp-body-sm` 14/20 | 输入框和正文默认 16px；表格、列表和卡片说明用 14px |
| 字段标签 | `pp-label` 14/20 700 | 表单项标题、列表人名 |
| 辅助注释 | `pp-caption` 12/16 | 副文、大写表头、时间戳 |

- 主要靠字重拉开层次：900 给页面主标题和大数字，700 给区块标题，400 给正文。
- 输入框字号固定 16px，防止手机 Safari 点击输入时自动放大页面。

## 尺寸与间距

基于 4px 倍数。控件里只有默认中号（`md`）按设备分两档：电脑上鼠标点得准用 **40px**，手机竖屏手指触控用 **48px**（符合 Apple ≥44pt、Google ≥48dp 的触控尺寸建议），通过 `mobile:` 自动切换。

| 档位 | 电脑端 | 手机竖屏 | 按钮左右内边距 | 常见位置 |
|---|---|---|---|---|
| `xs` | 24px | 24px | 12px | 顶栏或提示条里的紧凑小按钮 |
| `sm` | 32px | 32px | 16px | 表格行内按钮、卡片右上角操作、页签、分段开关 |
| `md` | 40px | 48px | 20px / 24px | 页面常规按钮、输入框、下拉框、数字步进器 |
| `lg` | 64px | 64px | 32px | 首屏醒目的大号主操作按钮 |

- **胶囊按钮左右内边距不少于高度的一半**，这样两个字的短按钮（如“查看”“停用”）也不会缩成奇怪的竖椭圆。
- 徽章不可点击，单独分三档：`16px`（名字下方的 `LevelBadge sm`）、`20px`（常规 `Badge` 与列表名字旁的 `LevelBadge md`）、`24px`（个人卡片上的 `LevelBadge lg`）。

## 圆角、描边与阴影

| 变量 | 数值 | 用在哪里 |
|---|---|---|
| `pp-radius-btn` | `1.9rem`（胶囊形） | 按钮、徽章、单行输入框、下拉框、页签条、分段控件、数字步进器 |
| `pp-radius-2xl` | `16px` | 面板卡片、弹窗、大入口卡、多行文本框（手机端面板自动收为 `12px`） |
| `pp-radius-xl` | `12px` | 侧栏菜单项、头像框、选项卡片、气泡菜单、顶部轻提示 |
| `pp-radius-3xl` | `24px` | 整页大面板（登录卡、状态页、全屏提示外框） |
| `pp-border-ink` | `2px solid #291334` | 卡片、弹窗、带框按钮、选中项等需要突出边界的元素 |
| `pp-shadow-pixel` / `pp-shadow-pixel-sm` | `4px` / `2px` 实心阴影 | 区分大容器浮层与常规按钮/选中态 |

## 动效与交互反馈

- **弹出进场**：弹窗、菜单、提醒条用 `180ms` 轻微上浮显现（`pop-in`），关闭时直接消失不拖泥带水。
- **按钮按压**：带描边的按钮默认有 `2px` 硬阴影，按下时往右下压实 `2px` 并收起阴影，做出类似实体按键的手感；无框 `ghost` 按钮按下轻微缩至 `0.95`。
- **常驻动效只留三处**：顶栏 `LiveChip` 的绿点呼吸、`NotePin` 批注圆钉的轻微软弹、AI 恐龙头像的 4 帧待机动画。系统开启“减少动态效果”时全部自动停掉。

## 图标与头像

- **前台用户页用 8×8 像素图标**（`PixelIcon` / `assets/PixelIcons`，共 60 个）：单色跟随文字颜色，按 `8 / 16 / 24 / 32` 的整数倍尺寸渲染最清晰。
- **管理后台用 24×24 线性图标**（`LineIcon` / `lucide-react`）：2px 圆头描边，默认 `18–20px`；前后台两套图标不混用。
- **头像**（`PixelAvatar`）：内置 8 款 `16×16` 像素画头像，也可传 4 款像素恐龙精灵图（`assets/Characters`，使用需保留署名），后台列表没头像时传 `name` 自动生成带描边的首字方块。

## 组件速查表

| 你想做什么 | 用哪个组件 |
|---|---|
| 搭整套页面框架或直接套现成页 | `recipes/AppShell`（前台双端外壳）· `recipes/AdminShell`（深紫一体后台外壳，带手机抽屉）· `recipes/AuthBlock`（登录注册）· `recipes/SettingsBlock`（个人设置）· `recipes/AdminCrudBlock`（后台审核与成员管理）· `recipes/StatusBlock`（404 / 无权限 / 维护 / 空工作区） |
| 放一块业务内容 | `Card` 或更省事的 `plum/Panel`（卡片内部灰底说明块用 `Inset`） |
| 做大号图文入口 | `plum/EntryTile` |
| 让用户做单选 / 多选 | 简短几个词用 `ToggleGroup`；带说明或图标的卡片网格用 `plum/OptionGroup` + `OptionCard`；手机上折叠成一行点开左右滑选用 `plum/PickerRow` + `SwipeSheet` |
| 切换同页不同面板 | `Tabs` |
| 搭表单 | `Field` + `Input` / `NativeSelect` / `Select` / `Textarea` · `Switch` · `Checkbox` · `RadioGroup` · `Slider` · `InputGroup` · `InputOTP` · `plum/NumberStepper`（数字步进）· `plum/Rating`（点选评分）· `plum/TagInput`（回车打标签）· `plum/Dropzone`（拖拽传文件）· 日期用 `Popover` + `Calendar` |
| 放操作按钮 | 每屏主操作用默认 `Button`；次要操作用暖灰 `secondary`（需要深紫高反差用 `ink`，返回进行中任务用 `cream`）；手机底部固定操作条用 `plum/ActionBar` |
| 展示列表或数据表 | 人员条目用 `plum/List` + `ListRow`；数据表用 `Table`（放进 `Panel flush` 自动贴边）+ `Pagination` |
| 展示统计指标与图表 | `plum/StatTile`（面板内三列数字）· `StatCard`（独立指标卡）· 零依赖轻量图 `BarList` / `ColumnChart` / `RadarChart` · 复杂多系列用 `Chart` (Recharts) |
| 标状态、等级、搜索命中 | `Badge` · `plum/LevelBadge` · `StatusDot` · `ColorSquares` · `Stars` · `Highlight` · `Progress` |
| 提示后台进行中的任务 | 顶栏常驻 `plum/LiveChip` + 页内可关闭提醒条 `FloatingNotice` |
| 弹窗、抽屉与轻提示 | `Dialog` · `AlertDialog`（二次确认）· `Sheet`（侧边/底部抽屉）· `Drawer`（下滑手势抽屉）· `plum/PopupCard`（倒计时邀请）· `sonner`（顶部轻提示）· `Alert` |
| 下拉菜单与快捷搜索 | `DropdownMenu` · `ContextMenu` · `Popover` · `Command`（⌘K） |
| 补充说明或原型批注 | `Tooltip` · `plum/NotePin` |
| 加载与空数据 | `Empty` · `Skeleton` · `Spinner` |
| 整屏提示（如横屏提示） | `plum/FullscreenNotice` |
