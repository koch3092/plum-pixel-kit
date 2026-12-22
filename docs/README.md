Plum Pixel 是一套温暖、清楚、带一点像素游戏味的界面语言：奶油色纸面、李子紫（`pp-neutral` #291334）2px 墨线、右下 4px 不模糊的硬投影、8×8 像素图标。适合工具型产品、游戏化产品和内部后台；下面的例子文字来自一个虚构的产品「小行星」：像素风的专注计时和打卡应用（用户端、后台、手机竖屏）。

## 这套东西怎么用

Plum Pixel 的“长相”只写一次（设计值 + 规则），再接到你会用的组件库上。日常开发走 shadcn；用 Ant Design 的项目走 antd 适配器。

| 层 | 是什么 | 在哪 |
|---|---|---|
| 1. 设计值 | 颜色、字号、间距、圆角、投影：`--pp-*` 变量 | tokens.json → tokens.css |
| 2. 主题 | 把 shadcn 的语义变量（`--primary`、`--background`…）指向 `--pp-*`，Plum 的字体和圆角，加上 `mobile:` 变体、`shadow-pixel` 等工具类、字号工具类（`pp-stat`…）。只有浅色：深色模式显示同样的颜色 | 预设 `init.json`：新项目 `create --preset`，老项目 `apply` |
| 3. 风格 | shadcn 每个组件的样式钩子（`cn-*`）重写成 Plum 的样子：胶囊控件、墨线、硬投影、电脑 40px / 手机 48px 的控件 | adapters/shadcn/plum.css，编译进每个组件 |
| 4. 改过的原件 | 风格够不着、写死在组件里的几处（选中的页签、禁用按钮、tooltip 字色、确认框的取消键），加上 Plum 多出来的变体（`cream` 按钮、徽章的 6 种颜色） | adapters/shadcn/codemods.ts |
| 5. 组合组件 | shadcn 没有的 Plum 组件：Panel、OptionCard、PickerRow、SwipeSheet、StatTile、EntryTile、NotePin、像素图标和头像、小图表… 只用 `@/components/ui/*` 搭成 | `@plum/<名字>` → components/plum/ |
| 6. 配方 | 页面外壳：AppShell（用户端，自带手机版）、AdminShell（后台）。拷进项目当起点改 | `@plum/app-shell`、`@plum/admin-shell` |

- **shadcn 项目**：`npx shadcn create … --preset <Plum 的 init.json>`，再 `npx shadcn add @plum/starter --overwrite`（32 个常用组件 + 全部组合组件），步骤见“在新项目里使用”。Base UI 和 Radix 两个底座都支持，同一份风格分别编译。
- **Ant Design 6 项目**：`<PlumAntd>` 包住应用（adapters/antd），antd 自己的组件就是 Plum 的样子；组合组件不能用。见 antd.md。
- **只用 Tailwind / 纯 CSS**：tokens.css + adapters/tailwind-v4.css，用 `bg-primary rounded-btn shadow-pixel mobile:p-3` 自己写。

## 设计原则（为什么长这样）

每条规则都能从下面四个因果链推出来。遇到这里没写到的情况，用它们来判断。

| 原则 | 因 → 果 | 落到界面上 |
|---|---|---|
| **墨线定形，颜色表意** | 粉彩色（`pp-primary` 青、`pp-cream` 奶油、`pp-base-200` 暖灰）和纸色 `pp-base-100` 之间的对比只有 1.2–1.9:1，靠颜色分不出边界 → 所以由 2px `pp-neutral` 墨线来画出每个“可以拿起来的东西”的轮廓 → 颜色就可以只负责意义（主操作、状态、分类）。 | 卡片、弹窗、主按钮、选中的选项、头像框都有 2px 墨线；未选中的选项只有 `pp-base-300` 淡边。 |
| **硬投影 = 浮起的一层** | 投影不模糊、不透明、固定在右下 → 它不是“光影”，而是“这一层在上面”的符号 → 所以投影大小只有两档，并且只给真正浮起来的东西。 | `pp-shadow-pixel`（4px）：面板、弹窗、入口卡、英雄按钮、浮动提醒。`pp-shadow-pixel-sm`（2px）：带墨线的按钮、选中的选项、批注圆钉、Toast、KPI 卡。扁平块（统计块、表头、引言、ghost/link 按钮）不加投影。 |
| **像素只做点缀** | 像素画是记忆点，但满屏像素会难读 → 所以像素只出现在图标、头像、投影和后台的小方块上 → 文字和布局是现代的：系统字体、圆角、宽松的留白。 | 字体用系统黑体（苹方、微软雅黑）；圆角从 8px 到胶囊；像素图标按 8 的整数倍显示。 |
| **两套布局，一套组件** | 电脑（鼠标、宽屏）和竖着拿的手机（拇指、窄屏）操作方式不同 → 同一个页面换外壳和排布，不换组件 → 规则写在“布局：电脑与手机竖屏”一节。 | `AppShell` 在电脑上是侧栏 + 顶栏，在手机上是标题栏 + 底部标签栏；Dialog 在手机上变底部弹层。 |

## 文字与语气

- **简体中文，短句，直接说事。** 名词做导航（专注、挑战、目标、回顾、我的），动词开头做按钮（开始专注、确认创建、回到专注、接受，一起专注），按钮 2–6 个字，不写“确定”“提交”这种不说明后果的词。
- **状态带数字。** “剩 12:34”“休息中 4:59”“已邀请 9s”“共 197 条记录 · 第 1–20 条”。比率精确到 0.1%：“43.6%”。没有数据写“—”。
- **“·”做分隔。** “番茄钟 · 25 分钟”“★★★☆☆ · 严格”“早睡早起 · 新手”。
- **确认框说后果。** “清除后回到初始的演示数据，当前身份不变。”破坏性的动作再确认一次，按钮写具体动词：“清除”“删除好友”。
- **说现状，再说怎么办。** 空状态：“没有找到记录。换一个时间范围或用户 UID 再查。”错误：“验证码已过期，请重新获取”。
- **称呼用“你”。** 欢迎语可以亲切一点：“早睡早起，欢迎回来”，其余保持平实。
- **不用 emoji，不用感叹号。** 符号只用 ✕ ‹ › « » ★ ✓ · …。数字和单位之间留空格：“8.6 秒”“近 7 天”。
- **演示数据要标出来。** 写死的示例数字旁放 `pp-accent` 的“演示”徽章；原型里待定的地方钉一个 `NotePin`（“待确认”）。

## 颜色

整套只有一个浅色主题（daisyUI cupcake 的原值）。所有 token 都以 `pp-` 开头（CSS 里是 `--pp-*`，字体是 `--font-pp-sans` / `--font-pp-mono`），不会和项目里其他库的 `--primary`、`--font-sans` 撞名。用语义名，不要在代码里写色值。

| 角色 | token | 用在 | 上面的字 |
|---|---|---|---|
| 页面底 | `pp-base-200` | body、卡片里的扁平块、表头、斑马行 | `pp-base-content` 14.2:1 |
| 纸 | `pp-base-100` | 面板、弹窗、顶栏、标签栏、输入框 | `pp-base-content` 15.9:1 |
| 墨 | `pp-neutral` | 2px 墨线、硬投影、侧栏/后台顶栏、`ink` 深色强调按钮 | `pp-neutral-content` 9.4:1 |
| 主色 | `pp-primary` | 唯一的主按钮、当前导航项、当前页签/分段、雷达图 | `pp-primary-content` 6.2:1 |
| 选中 | `pp-primary-soft` | 选中的选项卡（必配墨线 + 小投影） | `pp-base-content` |
| 粉 | `pp-secondary` | 装饰大字、角色徽章、后台标题前的小方块、最高等级 | `pp-secondary-content` 7.6:1 |
| 琥珀 | `pp-accent` | “演示数据”徽章、搜索高亮 | `pp-accent-content` 7.4:1 |
| 奶油 | `pp-cream` | 正在进行的事：LiveChip、浮动提醒 | `pp-base-content` 14.9:1 |
| 状态 | `pp-info` `pp-success` `pp-warning` `pp-error` | 等级、在线状态、权限徽章、提示条、危险按钮 | 各自的 `pp-*-content`（7:1 左右） |

- **次要文字**用 `pp-ink-muted`（70% 墨，6.2:1）；12px 注释用 `pp-ink-subtle`（60% 墨，4.45:1——源码原值，略低于 4.5:1，长段说明改用 `pp-ink-muted`）。
- **不要把 `pp-primary`、`pp-secondary`、`pp-error` 当正文色**——在纸色上只有 1.9–2.6:1。红字只用在本身有含义的短词上（“删除”），表单错误用 `pp-error-text`（4.5:1）。
- **分类色** `pp-tag-red/blue/orange/green/purple` 总是做成带 1px 墨线的方块并写出名字；图表单系列用 `pp-chart-teal`，图表放在 `pp-base-100` 上。
- **结构线**：顶栏、标签栏、底部操作条的分隔是 2px `pp-line`（10% 墨）；表格和弹窗内部是 1px `pp-base-200` / `pp-base-300`。
- 改了 `pp-neutral` 或 `pp-primary` 时，同时改它们的派生 token：`pp-ink-*`、`pp-line`、`pp-scrim`、`pp-primary-soft`。

## 字体

系统字体，不加载网络字体：`--font-pp-sans` 是 system-ui → 苹方 → 微软雅黑 → Noto Sans SC；ID、验证码、时间、链接用 `--font-pp-mono`。

| 层级 | 样式 | 用在 |
|---|---|---|
| 大数字 | `pp-stat` 30/36 900 | 统计块、KPI |
| 欢迎语 | `pp-greeting` 24/32 900 | 首页第一行 |
| 页面标题 | `pp-page-title` 20/28 900（手机 `pp-page-title-mobile` 18/28） | 顶栏 |
| 后台标题 | `pp-admin-title` 24/32 700 | `PageTitle` |
| 卡片/弹窗标题 | `pp-tile-title` 18/28 900、`pp-dialog-title` 18/28 700 | 入口卡、弹窗 |
| 面板标题 | `pp-section-title` 16/24 700 | `Panel` |
| 正文 | `pp-body` 16/24、`pp-body-sm` 14/20 | 输入框和页面默认 16px；卡片说明、表格、列表 14px |
| 标签 | `pp-label` 14/20 700 | 分组名、列表里的名字 |
| 注释 | `pp-caption` 12/16 | 卡片副文、表头（加粗）、时间 |

- 字重是层级的主要手段：900 给“这页是什么”，700 给区块，400 给内容。不要用颜色或大小写来做层级。
- 输入框一律 16px（手机 Safari 不会自动放大）。

## 间距、尺寸与布局

- 4px 网格（`pp-space-1` … `pp-space-8`）。电脑：页面内边距 24px，主栏和右栏间距 24px，卡片网格 16px，面板内边距 20px（后台 24px）。手机：页面和面板内边距都是 12px，网格 8px。
- 常用版式：主栏 + 340px 右栏（开始专注、计时页）；四列入口卡；后台内容最宽 1200px，三列 KPI。
- 控件高度见下面的尺寸表。列表和卡片里的操作用 sm，页面主操作用 md。
- 外壳尺寸：侧栏 208px、顶栏 64px、电脑最小宽度 1180px；手机标题栏 48px、标签栏 56px、内容最宽 672px；后台顶栏 56px、菜单 224px。

### 尺寸表

控件是拿来点的，所以中号按设备分两档：电脑用鼠标，点得准，40px 在弹窗和表单里比例合适；手机用手指，接触面约 8–10 毫米，要 48px（Apple ≥44pt、Google ≥48dp）。切换条件和布局一样，就是 `mobile:`。其他档两边一样。

| 档 | 电脑 | 手机竖屏 | 按钮左右留白 | 用在 |
|---|---|---|---|---|
| xs | 24 | 24 | 12 | 手机顶栏的小工具 |
| sm | 32 | 32 | 16 | 列表行、卡片里的操作；页签；分段控件（Toggle 默认） |
| md | 40 | 48 | 20 / 24 | 页面主操作；输入框、下拉框 |
| lg | 64 | 64 | 32 | 英雄按钮 |

- **胶囊按钮的左右留白 = 高度的一半**（lg 按 1.9rem 圆角算）。胶囊两头是半圆，留白小于半径时，“查看”这种两个字的按钮会像竖着的扁球。
- 写自己的控件时用 `h-(--pp-control-md) mobile:h-(--pp-control-md-touch)`。想在手机上也保持某个高度，要把 `mobile:` 一起写上，例如 `h-(--pp-control-sm) mobile:h-(--pp-control-sm)`。
- 徽章不是拿来点的，另有三档：16（名字下面的 LevelBadge sm）· 20（Badge；列表行名字旁的 LevelBadge md）· 24（资料卡的 LevelBadge lg）。

## 圆角、墨线、投影

| | 值 | 用在 |
|---|---|---|
| `pp-radius-btn` | 1.9rem（胶囊） | 按钮、徽章、输入框、下拉框、页签条、分段控件 |
| `pp-radius-2xl` | 16px | 面板、弹窗、入口卡、统计块（手机上的面板改为 `pp-radius-xl` 12px） |
| `pp-radius-xl` | 12px | 侧栏导航项、头像框、选项卡、气泡 |
| `pp-radius-3xl` | 24px | 最大的容器：全屏提示卡、全屏选择卡、托盘 |
| `pp-radius-none` | 0 | 后台的像素方块（空状态图标框、首字头像、分类色块、标题小方块） |
| `pp-border-ink` | 2px `pp-neutral` | 一切浮起的、可拿起的东西 |
| `pp-shadow-pixel` / `pp-shadow-pixel-sm` | 4px / 2px 硬投影 | 见设计原则第 2 条 |

## 动效与状态

- **进场**：浮层、弹窗、提醒条、气泡用 `pop-in`——上移 6px、0.98 → 1、180ms ease-out。没有离场动画，直接消失。
- **按钮**：带墨线的按钮默认有 2px 小硬投影，按下时向右下位移 2px 并压平投影（实体键程）；无框的 `ghost` 按下缩到 0.95。
- **入口卡**：hover 上移 2px、底色变 `pp-paper-hover`（150ms）。
- **持续动效只有三种**，都表示“这里有事”：LiveChip 的绿点脉冲、NotePin 的轻微缩放、AI 头像的 4 帧待机。系统设置“减少动态效果”时全部停掉。
- **状态表**：选中 = 墨线 + `pp-primary-soft` + 小投影；当前位置 = `pp-primary` 填充；禁用 = 60% 透明（选项）或 20% 墨底（按钮），并且说明原因；键盘焦点 = 2px 实线外扩 2px（按钮用 `pp-neutral-focus`）。触屏上不做 hover 效果。

## 图标与图像

- **用户端用 8×8 像素图标**（`PixelIcon` / assets/PixelIcons）：单色、画在 currentColor 上，按 16、24、32px 显示。
- **后台用 24×24 线性图标**（`LineIcon` / assets/LineIcons）：描边 2、圆头，20px；shadcn 组件里的 lucide 图标是同一种风格。两套不混用。
- **头像是 16×16 像素画**（`PixelAvatar` / assets/Avatars），放在 2px 墨线的圆角方框里；AI 和陪伴角色用像素恐龙精灵图（assets/Characters），底色换成 `pp-avatar-ai-bg` 来和真人区分；恐龙是第三方素材，用到产品里要署名（见 assets/Characters/CREDITS.md）。后台没有图时用首字方块。
- **图片一律整数倍放大**并加 `pp-pixelated`。没有插画、照片、渐变、emoji。标识的放法见 assets/Logos。

## 组件地图

shadcn 组件名照旧；带 `plum/` 的是组合组件，`recipes/` 是配方。

| 我要… | 用 |
|---|---|
| 搭页面框架 | `recipes/AppShell`（用户端，自带手机版）· `recipes/AdminShell` + `plum/PageTitle`（后台） |
| 放一块内容 | `Card` 或 `plum/Panel`（里面的扁平块用 `Inset`、`StatTiles`） |
| 首页入口 | `plum/EntryTile` |
| 选一个选项 | 几个字：`ToggleGroup`（分段）；带说明或图：`plum/OptionGroup` + `OptionCard`（表单里用 Field + RadioGroup 选项卡）；手机上：`plum/PickerRow` → `SwipeSheet` |
| 切换数据集 | `Tabs` |
| 填表 | `Field` + `Input` / `NativeSelect` / `Select` / `Textarea` · `Switch` · `Checkbox` · `RadioGroup` · `Slider` · `InputGroup` · `InputOTP` · 日期：`Popover` + `Calendar` |
| 主操作 | 一个 `Button`（default 主色）；英雄按钮加 `shadow-pixel`；手机上钉在 `plum/ActionBar` |
| 列人 / 列记录 | `plum/List` + `ListRow`；表格 `Table`（放在 `Panel flush` 里）+ `Pagination` |
| 显示数字 | `plum/StatTile`（卡片内）· `StatCard`（仪表盘）· `BarList` · `ColumnChart` · `RadarChart` |
| 标记状态 | `Badge` · `plum/LevelBadge` · `StatusDot` · `ColorSquares` · `Stars` · `Progress` |
| 提醒正在进行的事 | `plum/LiveChip`（常驻顶栏）+ `FloatingNotice`（可关） |
| 打断一下 | `Dialog` / `AlertDialog` · `Sheet` · `plum/PopupCard`（限时邀请）· Toast（`sonner`）· `Alert` |
| 菜单和浮层 | `DropdownMenu` · `Popover` · `Command` |
| 解释 | `Tooltip`（补充）· `plum/NotePin`（原型里的待确认问题） |
| 空和加载 | `Empty` · `Skeleton` · `Spinner` |
| 整屏拦住 | `plum/FullscreenNotice` |

## 规则清单

- 每屏一个主按钮（`Button` 默认的主色）。第二个重要的动作用暖灰的 `secondary`（不抢主色风头；需要深紫反差时用 `ink`），其余用 `ghost`。
- 浮起的东西 = 2px 墨线 + 硬投影；扁平的东西两样都不要。不要用模糊阴影、渐变、彩色左边框卡片。
- 颜色从不单独表达意思：状态点配词、分类色块配名字、等级徽章写等级名、未读数在 aria-label 里说出来。
- 不可用的东西照样显示，并说为什么（“规则待定”角标、置灰按钮上的 tooltip）。
- 页面里的值都来自 token：`var(--pp-primary)`、`bg-primary`、`rounded-(--pp-radius-2xl)`……不要写死色值和尺寸。
- 两种布局一套组件：样式差别用 `mobile:`，结构差别用 `useMobileLayout()`。
