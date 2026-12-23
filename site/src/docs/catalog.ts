import { COMPONENT_DOCS, REGISTRY_ITEMS, UNPACKED_SLUGS } from "@/generated/catalog-data"

export type CategoryId =
  | "blocks"
  | "actions"
  | "forms"
  | "layout"
  | "data"
  | "feedback"
  | "overlays"
  | "navigation"
  | "pixel"

export type ComponentLayer = "ui" | "plum" | "recipe"

export interface ComponentEntry {
  slug: string
  title: string
  zhTitle: string
  category: CategoryId
  layer: ComponentLayer
  summary: string
  docKeys: string[]
  related: string[]
}

export const CATEGORIES: { id: CategoryId; label: string; icon: string; description: string }[] = [
  { id: "blocks", label: "页面模板与外壳 Blocks", icon: "compass", description: "开箱即用的登录注册、个人设置、后台 CRUD 表格、异常状态页与双端应用外壳" },
  { id: "actions", label: "操作与按钮", icon: "target", description: "主次按钮、按钮组、切换开关与快捷键帽" },
  { id: "forms", label: "表单与输入", icon: "book", description: "输入框、选择器、单多选、滑块、日期与表单行" },
  { id: "layout", label: "布局与面板容器", icon: "dashboard", description: "标准面板卡片、选项网格、入口卡、手风琴与分割容器" },
  { id: "data", label: "数据、列表与图表", icon: "grid", description: "表格、列表行、统计数字块、轻量图表、头像与徽章" },
  { id: "feedback", label: "反馈、状态与提醒", icon: "replay", description: "提示条、浮动进行中胶囊、限时邀请卡、批注圆钉与加载态" },
  { id: "overlays", label: "弹窗、抽屉与浮层", icon: "puzzle", description: "居中弹窗/手机底弹层、确认框、侧边抽屉、左右滑选层与气泡" },
  { id: "navigation", label: "导航与菜单", icon: "friends", description: "胶囊页签、深紫侧栏、下拉菜单、右键菜单、面包屑与分页" },
  { id: "pixel", label: "像素资产与双端工具", icon: "person", description: "8×8 像素图标、线性图标、16×16 像素头像与双布局作用域" },
]

export const CATALOG: ComponentEntry[] = [
  // 0. Page Blocks & Shells
  { slug: "auth-card", title: "AuthBlock", zhTitle: "登录与注册认证页", category: "blocks", layer: "recipe", summary: "含双栏品牌亮点卡、登录/注册页签切换、密码明文开关、第三方 OAuth 与错误提示的整页认证模板。", docKeys: ["AuthBlock"], related: ["app-shell", "field", "input", "alert"] },
  { slug: "settings-page", title: "SettingsBlock", zhTitle: "个人资料与偏好设置页", category: "blocks", layer: "recipe", summary: "涵盖 16×16 像素头像选择、基本资料、节奏选项卡、声音通知开关、安全键值表与二次确认危险操作区。", docKeys: ["SettingsBlock"], related: ["app-shell", "tabs", "option-card", "switch"] },
  { slug: "admin-crud-page", title: "AdminCrudBlock", zhTitle: "后台筛选与数据表格页", category: "blocks", layer: "recipe", summary: "按运营动作组织的成员管理页：状态页签即计数与筛选、待审核提醒、一张卡里完成搜索/批量/分页，行点开详情抽屉，新增用弹窗，停用先确认，操作后可撤销。", docKeys: ["AdminCrudBlock"], related: ["admin-shell", "table", "stat", "fact-sheet"] },
  { slug: "status-page", title: "StatusBlock", zhTitle: "404 与异常状态整页", category: "blocks", layer: "recipe", summary: "内置 404、403、500、系统维护与空工作区 5 套像素预设，附带后端 PATH / TRACE 追踪号一键复制条。", docKeys: ["StatusBlock"], related: ["empty", "notices", "panel"] },
  { slug: "app-shell", title: "AppShell", zhTitle: "用户端双布局外壳", category: "blocks", layer: "recipe", summary: "同一套页面在电脑上是深紫侧栏+顶栏，在手机竖屏自动切换为吸顶标题栏+底部标签栏。", docKeys: ["AppShell", "AppShellPhone"], related: ["auth-card", "settings-page", "sidebar", "use-mobile-layout"] },
  { slug: "admin-shell", title: "AdminShell", zhTitle: "管理后台外壳", category: "blocks", layer: "recipe", summary: "深紫顶栏 + 深紫一体侧栏 + 最宽 1200px 暖纸画布的桌面后台框架，与用户端共享统一导航视觉语言。", docKeys: ["AdminShell"], related: ["admin-crud-page", "fact-sheet", "table"] },

  // 1. Actions
  { slug: "button", title: "Button", zhTitle: "按钮", category: "actions", layer: "ui", summary: "胶囊形、2px 墨线与 2px 小硬投影，按下向右下压实 2px，电脑 40px / 手机 48px。", docKeys: ["Button"], related: ["button-group", "toggle", "badge"] },
  { slug: "button-group", title: "ButtonGroup", zhTitle: "按钮组", category: "actions", layer: "ui", summary: "并排相连的一组胶囊按钮，首尾保留完整半圆弧，内部共享墨线。", docKeys: ["Button"], related: ["button", "toggle-group"] },
  { slug: "toggle", title: "Toggle", zhTitle: "按压开关按钮", category: "actions", layer: "ui", summary: "双态按压按钮，按下后填充主色青，适合筛选开关或工具栏图标。", docKeys: ["ToggleGroup"], related: ["toggle-group", "button", "switch"] },
  { slug: "toggle-group", title: "ToggleGroup", zhTitle: "分段控件", category: "actions", layer: "ui", summary: "连成一排的单选/多选分段条：未选段暖灰、当前段主色，手机上可平分整行。", docKeys: ["ToggleGroup"], related: ["tabs", "toggle", "option-card"] },
  { slug: "kbd", title: "Kbd", zhTitle: "快捷键帽", category: "actions", layer: "ui", summary: "纸色加厚底边的小键帽，放进深色 Tooltip 时自动反白。", docKeys: ["SmallParts"], related: ["command", "tooltip"] },

  // 2. Forms
  { slug: "field", title: "Field", zhTitle: "表单项容器", category: "forms", layer: "ui", summary: "组织标签、输入控件、说明文字与错误提示，包裹单选/多选时自动变成选项卡。", docKeys: ["Field", "ChoiceCard"], related: ["input", "label", "option-card"] },
  { slug: "input", title: "Input", zhTitle: "单行输入框", category: "forms", layer: "ui", summary: "胶囊单行输入框：纸色底、16px 常规字、聚焦时细边变浓墨色，电脑 40px / 手机 48px。", docKeys: ["Field"], related: ["input-group", "textarea", "field"] },
  { slug: "input-group", title: "InputGroup", zhTitle: "组合输入框", category: "forms", layer: "ui", summary: "带前缀图标、后缀单位或内嵌小按钮的胶囊输入框。", docKeys: ["InputGroup"], related: ["input", "button"] },
  { slug: "textarea", title: "Textarea", zhTitle: "多行文本框", category: "forms", layer: "ui", summary: "多行文本输入区，采用 16px 卡片圆角，长高后四角依然方正自然。", docKeys: ["Field"], related: ["input", "field"] },
  { slug: "native-select", title: "NativeSelect", zhTitle: "原生下拉框", category: "forms", layer: "ui", summary: "与 Input 同高同字号的胶囊原生下拉框，在手机上直接唤起系统滚轮选择器。", docKeys: ["Field"], related: ["select", "input"] },
  { slug: "select", title: "Select", zhTitle: "自定义下拉选择", category: "forms", layer: "ui", summary: "支持分组与自定义选项渲染的下拉框，弹出列表带 2px 墨线与硬投影。", docKeys: ["Select"], related: ["native-select", "combobox", "dropdown-menu"] },
  { slug: "combobox", title: "Combobox", zhTitle: "可搜索组合框", category: "forms", layer: "ui", summary: "带关键词过滤与多选暖灰标签（Chip）的下拉搜索选择器。", docKeys: ["Select"], related: ["select", "command"] },
  { slug: "checkbox", title: "Checkbox", zhTitle: "复选框", category: "forms", layer: "ui", summary: "24px 的 8px 圆角方块，勾选后墨色实心填充配纸色粗勾。", docKeys: ["Choices"], related: ["radio-group", "switch", "field"] },
  { slug: "radio-group", title: "RadioGroup", zhTitle: "单选框组", category: "forms", layer: "ui", summary: "24px 纸色圆盘配墨色圆点；配合 FieldLabel 可组成带硬投影的选择卡。", docKeys: ["Choices", "ChoiceCard"], related: ["option-card", "checkbox", "toggle-group"] },
  { slug: "switch", title: "Switch", zhTitle: "拨动开关", category: "forms", layer: "ui", summary: "48×24 胶囊开关：关闭为暖灰底槽，开启填充主色青与 2px 墨线，状态一眼可辨。", docKeys: ["Choices"], related: ["checkbox", "toggle"] },
  { slug: "slider", title: "Slider", zhTitle: "滑块条", category: "forms", layer: "ui", summary: "8px 粗轨道配 24px 主色描边圆钮，已选区段呈现醒目的粗青色条。", docKeys: ["SliderProgress"], related: ["progress"] },
  { slug: "input-otp", title: "InputOTP", zhTitle: "验证码输入格", category: "forms", layer: "ui", summary: "一格一位的 48px 方格验证码输入控件，当前激活格带清晰焦点环。", docKeys: ["InputGroup"], related: ["input", "field"] },
  { slug: "calendar", title: "Calendar", zhTitle: "日历面板", category: "forms", layer: "ui", summary: "装在 Popover 里的日期选择面板，选中日期以主色胶囊高亮。", docKeys: ["DatePicker"], related: ["popover", "input"] },
  { slug: "label", title: "Label", zhTitle: "表单标签", category: "forms", layer: "ui", summary: "14px 字重标签，与控件绑定后点击文字即可触发聚焦或切换。", docKeys: ["Field", "Choices"], related: ["field", "checkbox", "switch"] },
  { slug: "form", title: "Form", zhTitle: "表单校验绑定", category: "forms", layer: "ui", summary: "对接受控校验状态与无障碍 aria-invalid / aria-describedby 关联的表单原语。", docKeys: ["Field"], related: ["field", "input"] },
  { slug: "number-stepper", title: "NumberStepper", zhTitle: "数字步进器", category: "forms", layer: "plum", summary: "胶囊整数步进器（− / 数值 / +），带 2px 墨线与小硬投影，支持上下方向键、单位后缀与电脑 40px / 手机 48px 双档尺寸。", docKeys: ["NumberStepper"], related: ["input", "slider", "field"] },
  { slug: "rating", title: "Rating", zhTitle: "可交互像素评分器", category: "forms", layer: "plum", summary: "支持 star / heart / flame 三种 8×8 像素图标的可交互评分控件，具备悬停预览、分档短词提示与键盘方向键切换。", docKeys: ["Rating"], related: ["marks", "pixel-icon", "field"] },
  { slug: "tag-input", title: "TagInput", zhTitle: "多标签胶囊输入框", category: "forms", layer: "plum", summary: "回车或逗号生成带墨线胶囊标签、退格删除末尾标签，内置重复防抖提示、上限计数与快捷推荐标签行。", docKeys: ["TagInput"], related: ["input", "combobox", "badge"] },
  { slug: "dropzone", title: "Dropzone", zhTitle: "文件拖拽上传框", category: "forms", layer: "plum", summary: "支持拖拽悬停墨线高亮、扩展名与体积上限校验、已选文件清单与移除操作的上传区组件。", docKeys: ["Dropzone"], related: ["empty", "field", "button"] },

  // 3. Layout & Panels
  { slug: "panel", title: "Panel · Inset", zhTitle: "标准内容面板", category: "layout", layer: "plum", summary: "页面最常用的 2px 墨线 + 4px 硬投影区块卡片，支持右上角操作区、贴边表格与内嵌扁平块 Inset。", docKeys: ["Panel"], related: ["card", "table", "stat"] },
  { slug: "card", title: "Card", zhTitle: "基础卡片", category: "layout", layer: "ui", summary: "Panel 的底层 shadcn 卡片原语：纸色底、16px 圆角（手机 12px）、2px 墨线与 4px 硬投影。", docKeys: ["Card"], related: ["panel", "entry-tile"] },
  { slug: "option-card", title: "OptionCard · OptionGroup", zhTitle: "选项卡片网格", category: "layout", layer: "plum", summary: "多列选择卡片：未选中淡边，选中立刻浮起 2px 墨线、浅青底色与 2px 小硬投影。", docKeys: ["OptionCard"], related: ["picker-row", "swipe-sheet", "radio-group"] },
  { slug: "picker-row", title: "PickerRow", zhTitle: "手机折叠选择行", category: "layout", layer: "plum", summary: "手机竖屏下把多张带图选项卡收成一行摘要，点击唤起全屏 SwipeSheet。", docKeys: ["PickerRow"], related: ["swipe-sheet", "option-card"] },
  { slug: "entry-tile", title: "EntryTile", zhTitle: "首页大入口卡", category: "layout", layer: "plum", summary: "带像素插画区的大号可点按入口卡，悬停上移 2px 并切换暖白纸色，支持右上角角标。", docKeys: ["EntryTile"], related: ["panel", "note-pin", "pixel-avatar"] },
  { slug: "accordion", title: "Accordion", zhTitle: "手风琴折叠组", category: "layout", layer: "ui", summary: "细线分隔的可展开问答或设置分组，标题 16px 粗体。", docKeys: ["Accordion"], related: ["collapsible", "panel"] },
  { slug: "collapsible", title: "Collapsible", zhTitle: "单块折叠容器", category: "layout", layer: "ui", summary: "控制任意内容区域展开与收起的无样式交互容器。", docKeys: ["Accordion"], related: ["accordion"] },
  { slug: "resizable", title: "Resizable", zhTitle: "可拖拽分栏", category: "layout", layer: "ui", summary: "支持鼠标与键盘拖拽调整比例的分栏面板容器。", docKeys: [], related: ["panel", "scroll-area"] },
  { slug: "scroll-area", title: "ScrollArea", zhTitle: "自定义滚动区", category: "layout", layer: "ui", summary: "跨平台统一外观的细滚动条容器，适合定高列表或侧栏。", docKeys: [], related: ["panel", "list-row"] },
  { slug: "separator", title: "Separator", zhTitle: "分隔线", category: "layout", layer: "ui", summary: "1px base-300 水平或垂直结构细线。", docKeys: ["SmallParts"], related: ["panel", "card"] },
  { slug: "aspect-ratio", title: "AspectRatio", zhTitle: "固定宽高比盒", category: "layout", layer: "ui", summary: "保持画布、像素插画或封面固定比例的排版容器。", docKeys: [], related: ["card", "entry-tile"] },
  { slug: "direction", title: "Direction", zhTitle: "文本方向上下文", category: "layout", layer: "ui", summary: "为子树提供 LTR / RTL 书写方向上下文的 Provider。", docKeys: [], related: ["app-shell"] },

  // 4. Data Display & Charts
  { slug: "table", title: "Table", zhTitle: "数据表格", category: "data", layer: "ui", summary: "12px 粗体大写表头、14px 正文、悬停微灰行；放进 Panel flush 自动贴边裁圆角。", docKeys: ["Table"], related: ["panel", "pagination", "marks"] },
  { slug: "list-row", title: "List · ListRow", zhTitle: "人员与记录列表行", category: "data", layer: "plum", summary: "左头像、中标题+等宽 ID、右操作按钮的标准列表行，行间以细线分隔。", docKeys: ["ListRow"], related: ["item", "pixel-avatar", "marks"] },
  { slug: "item", title: "Item", zhTitle: "通用条目原语", category: "data", layer: "ui", summary: "ListRow 底层的 shadcn 条目组合原语，包含 Media、Title、Description 与 Actions 插槽。", docKeys: ["ListRow"], related: ["list-row"] },
  { slug: "fact-sheet", title: "FactSheet · PageTitle", zhTitle: "详情键值表与后台标题", category: "data", layer: "plum", summary: "详情页顶部的双列灰底属性表 FactSheet，以及带粉色像素方块的后台标题 PageTitle。", docKeys: ["FactSheet"], related: ["admin-shell", "badge", "panel"] },
  { slug: "stat", title: "StatTile · StatCard", zhTitle: "统计数字块与 KPI 卡", category: "data", layer: "plum", summary: "30px 900 极粗数字展示：StatTile 用于面板内三列扁平块，StatCard 用于后台独立 KPI 卡片。", docKeys: ["Stats"], related: ["charts", "panel", "badge"] },
  { slug: "charts", title: "RadarChart · BarList · ColumnChart", zhTitle: "零依赖轻量图表", category: "data", layer: "plum", summary: "纯 SVG/HTML 绘制的六维雷达图、横向排行条形表与每日柱状图，无需庞大图表库。", docKeys: ["Charts"], related: ["chart", "stat", "panel"] },
  { slug: "chart", title: "Chart (Recharts)", zhTitle: "多系列统计图表容器", category: "data", layer: "ui", summary: "已绑定 Plum 五色图表令牌（--chart-1…5）与墨线浮层样式的 Recharts 容器。", docKeys: ["Charts"], related: ["charts", "stat"] },
  { slug: "badge", title: "Badge", zhTitle: "状态与分类徽章", category: "data", layer: "ui", summary: "20px 胶囊徽章，内置主色、暖灰、深紫 ink、信息、成功、警示、粉色与高对比未读数字 count 等 13 种变体。", docKeys: ["Badge"], related: ["marks", "button"] },
  { slug: "avatar", title: "Avatar", zhTitle: "圆角方框头像", category: "data", layer: "ui", summary: "12px 圆角方框 + 2px 墨线头像容器，自动开启像素整数倍清晰渲染。", docKeys: ["Avatar"], related: ["pixel-avatar", "list-row"] },
  { slug: "carousel", title: "Carousel", zhTitle: "轮播画廊", category: "data", layer: "ui", summary: "支持触摸滑动与左右胶囊切换按钮的卡片轮播组件。", docKeys: [], related: ["swipe-sheet", "card"] },
  { slug: "empty", title: "Empty", zhTitle: "空状态占位", category: "data", layer: "ui", summary: "墨线像素方框图标 + 现状标题 + 下一步引导文案的标准空状态块。", docKeys: ["Empty"], related: ["skeleton", "spinner"] },

  // 5. Feedback & Marks
  { slug: "alert", title: "Alert", zhTitle: "内联提示框", category: "feedback", layer: "ui", summary: "带 2px 墨线与 4px 硬投影的醒目页面提示框，支持常规与危险警示态。", docKeys: ["Alert"], related: ["notices", "sonner"] },
  { slug: "notices", title: "Notices (5 组件)", zhTitle: "全局浮动提醒与手机操作条", category: "feedback", layer: "plum", summary: "包含手机底部操作条 ActionBar、奶油色提醒条 FloatingNotice、限时邀请卡 PopupCard、顶栏进行中胶囊 LiveChip 与整屏拦截页 FullscreenNotice。", docKeys: ["Notices", "FullscreenNotice"], related: ["app-shell", "alert", "sonner"] },
  { slug: "marks", title: "Marks (6 组件)", zhTitle: "状态点、星级与等级小标记", category: "feedback", layer: "plum", summary: "包含九级等级徽章 LevelBadge（16/20/24 三档）、在线状态点 StatusDot、星级 Stars、分类像素方块 ColorSquares、搜索高亮 Highlight 与双行单元格 CellStack。", docKeys: ["Marks"], related: ["badge", "table", "list-row"] },
  { slug: "note-pin", title: "NotePin", zhTitle: "原型待确认批注圆钉", category: "feedback", layer: "plum", summary: "轻微脉动的黄色编号圆钉，点击在顶层弹出待确认需求说明卡片。", docKeys: ["NotePin"], related: ["popover", "tooltip", "entry-tile"] },
  { slug: "sonner", title: "Sonner (Toaster)", zhTitle: "顶部轻提示 Toast", category: "feedback", layer: "ui", summary: "白纸底、2px 墨线、12px 圆角与 2px 小硬投影的顶部居中瞬时通知。", docKeys: ["Toast"], related: ["alert", "notices"] },
  { slug: "toast", title: "Toast (Base)", zhTitle: "基础通知原语", category: "feedback", layer: "ui", summary: "Base UI 底座对应的原生 Toast 通知组件。", docKeys: ["Toast"], related: ["sonner"] },
  { slug: "progress", title: "Progress", zhTitle: "进度条", category: "feedback", layer: "ui", summary: "20% 墨色轨道上的 8px 主色圆头进度条。", docKeys: ["SliderProgress"], related: ["slider", "spinner"] },
  { slug: "skeleton", title: "Skeleton", zhTitle: "骨架屏占位", category: "feedback", layer: "ui", summary: "base-300 暖灰柔和呼吸动画色块，用于数据加载占位。", docKeys: ["SmallParts"], related: ["spinner", "empty"] },
  { slug: "spinner", title: "Spinner", zhTitle: "加载旋转器", category: "feedback", layer: "ui", summary: "可放入按钮文字前或空状态盒内的轻量旋转加载图标。", docKeys: ["SmallParts"], related: ["button", "skeleton"] },

  // 6. Overlays
  { slug: "dialog", title: "Dialog", zhTitle: "模态对话框", category: "overlays", layer: "ui", summary: "电脑上为居中墨线硬投影弹窗；手机竖屏下自动变形为贴底弹层，底部按钮平分宽度。", docKeys: ["Dialog"], related: ["alert-dialog", "sheet", "swipe-sheet"] },
  { slug: "alert-dialog", title: "AlertDialog", zhTitle: "二次确认弹窗", category: "overlays", layer: "ui", summary: "破坏性动作确认框：取消键默认安静的 ghost，主操作或危险操作为唯一填色按钮。", docKeys: ["AlertDialog"], related: ["dialog", "button"] },
  { slug: "sheet", title: "Sheet", zhTitle: "侧边/底部抽屉面板", category: "overlays", layer: "ui", summary: "从屏幕四边滑出的 2px 墨线抽屉层，适合过滤抽屉或移动端导航。", docKeys: ["Sheet"], related: ["drawer", "dialog"] },
  { slug: "drawer", title: "Drawer", zhTitle: "手势下滑底部抽屉", category: "overlays", layer: "ui", summary: "基于 Vaul 支持手指拖拽关闭的移动端底部抽屉层。", docKeys: ["Sheet"], related: ["sheet", "swipe-sheet"] },
  { slug: "swipe-sheet", title: "SwipeSheet", zhTitle: "全屏左右滑选弹层", category: "overlays", layer: "plum", summary: "手机竖屏下配合 PickerRow 使用的全屏卡片滑选器，带圆点页码与底部确认条。", docKeys: ["SwipeSheet"], related: ["picker-row", "option-card"] },
  { slug: "popover", title: "Popover", zhTitle: "气泡浮层", category: "overlays", layer: "ui", summary: "带 2px 墨线与 2px 小硬投影的通用非模态弹出层，常用于承载日历或筛选表单。", docKeys: ["Popover"], related: ["dropdown-menu", "tooltip", "calendar"] },
  { slug: "hover-card", title: "HoverCard", zhTitle: "悬停资料预览卡", category: "overlays", layer: "ui", summary: "鼠标悬停在用户名或链接上时浮出的墨线预览小卡片。", docKeys: ["Popover"], related: ["popover", "tooltip"] },
  { slug: "tooltip", title: "Tooltip", zhTitle: "文字提示气泡", category: "overlays", layer: "ui", summary: "深李子紫底配浅紫字的紧凑 4px 圆角提示条，用于图标按钮或禁用原因说明。", docKeys: ["Popover"], related: ["note-pin", "kbd"] },
  { slug: "command", title: "Command", zhTitle: "命令搜索面板", category: "overlays", layer: "ui", summary: "支持键盘上下选择与分组过滤的快捷命令列表面板（⌘K）。", docKeys: ["Command"], related: ["dialog", "combobox", "kbd"] },

  // 7. Navigation
  { slug: "tabs", title: "Tabs", zhTitle: "胶囊页签", category: "navigation", layer: "ui", summary: "base-200 托盘上的胶囊页签：当前项主色填充，手机竖屏自动平分整行宽度。", docKeys: ["Tabs"], related: ["toggle-group", "panel"] },
  { slug: "sidebar", title: "Sidebar", zhTitle: "深紫侧边导航栏", category: "navigation", layer: "ui", summary: "Plum 签名深李子紫侧栏：当前导航项主色青胶囊 + 小硬投影，支持折叠为图标栏。", docKeys: ["AppShell"], related: ["app-shell", "navigation-menu"] },
  { slug: "dropdown-menu", title: "DropdownMenu", zhTitle: "下拉操作菜单", category: "navigation", layer: "ui", summary: "2px 墨线 + 2px 小硬投影的弹出菜单，支持分组、快捷键、单多选与危险红字项。", docKeys: ["DropdownMenu"], related: ["context-menu", "menubar", "popover"] },
  { slug: "context-menu", title: "ContextMenu", zhTitle: "右键上下文菜单", category: "navigation", layer: "ui", summary: "鼠标右键唤起的墨线硬投影操作菜单，视觉与 DropdownMenu 同族。", docKeys: ["DropdownMenu"], related: ["dropdown-menu"] },
  { slug: "menubar", title: "Menubar", zhTitle: "桌面顶部菜单栏", category: "navigation", layer: "ui", summary: "32px 胶囊条形态的桌面应用多级菜单栏。", docKeys: ["DropdownMenu"], related: ["dropdown-menu", "navigation-menu"] },
  { slug: "navigation-menu", title: "NavigationMenu", zhTitle: "站点展开导航栏", category: "navigation", layer: "ui", summary: "带悬浮大面板的顶部站点导航菜单。", docKeys: [], related: ["menubar", "tabs"] },
  { slug: "breadcrumb", title: "Breadcrumb", zhTitle: "面包屑路径", category: "navigation", layer: "ui", summary: "后台或多层级详情页顶部的层级路径导航。", docKeys: [], related: ["admin-shell", "pagination"] },
  { slug: "pagination", title: "Pagination", zhTitle: "页码分页器", category: "navigation", layer: "ui", summary: "采用 32px sm 胶囊按钮组成的紧凑页码导航条。", docKeys: ["Pagination"], related: ["table", "button"] },

  // 8. Pixel Assets & Layout Utilities
  { slug: "pixel-icon", title: "PixelIcon · LineIcon · PixelArt", zhTitle: "8×8 像素图标与线性图标", category: "pixel", layer: "plum", summary: "用户端 8×8 像素图标（按 16/24/32 整数倍显示）与后台 24×24 线性图标组件。", docKeys: ["PixelIcons"], related: ["pixel-avatar", "app-shell", "admin-shell"] },
  { slug: "pixel-avatar", title: "PixelAvatar · AvatarStack", zhTitle: "16×16 像素头像与叠放组", category: "pixel", layer: "plum", summary: "内置 8 款 16×16 像素画头像、AI 恐龙精灵待机帧动画与后台首字方块头像。", docKeys: ["Avatar"], related: ["avatar", "pixel-icon", "list-row"] },
  { slug: "use-mobile-layout", title: "useMobileLayout · LayoutScope · DeviceFrame", zhTitle: "电脑/手机双布局控制器", category: "pixel", layer: "plum", summary: "与 CSS mobile: 同步的布局判断 Hook，以及可在任意屏幕强制模拟手机/电脑的 DeviceFrame 与 LayoutScope。", docKeys: ["AppShellPhone"], related: ["app-shell", "dialog"] },
]

export const CATALOG_BY_SLUG = new Map<string, ComponentEntry>(CATALOG.map((c) => [c.slug, c]))

export function isLiveUnpacked(slug: string): boolean {
  return (UNPACKED_SLUGS as readonly string[]).includes(slug)
}

export function getComponentMarkdown(entry: ComponentEntry): string {
  return entry.docKeys
    .map((k) => COMPONENT_DOCS[k])
    .filter(Boolean)
    .join("\n\n---\n\n")
}

export function getRegistryItem(slug: string) {
  return REGISTRY_ITEMS[slug] ?? null
}
