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
  { id: "blocks", label: "现成页面与框架", icon: "compass", description: "登录注册、个人设置、后台成员审核表、404 状态页以及前后台页面外框" },
  { id: "actions", label: "按钮与开关", icon: "target", description: "主次按钮、连排按钮组、按压开关与键盘快捷键标签" },
  { id: "forms", label: "表单与输入", icon: "book", description: "输入框、下拉选择、单选多选、数字步进器、星级评分、标签输入与拖拽传文件" },
  { id: "layout", label: "卡片与排版容器", icon: "dashboard", description: "内容面板、选项卡片网格、首页大入口卡、折叠面板与可拖拽分栏" },
  { id: "data", label: "表格、列表与图表", icon: "grid", description: "数据表格、人员列表行、统计数字卡、轻量图表、头像与状态徽章" },
  { id: "feedback", label: "提示、进度与角标", icon: "replay", description: "页内警告框、顶部轻提示、悬浮计时条、邀请弹窗、等级徽章与加载动画" },
  { id: "overlays", label: "弹窗、抽屉与气泡", icon: "puzzle", description: "对话框、二次确认框、侧滑抽屉、手机下滑抽屉、气泡卡片与快捷命令框" },
  { id: "navigation", label: "导航、页签与菜单", icon: "friends", description: "胶囊页签、左侧深紫导航栏、下拉菜单、右键菜单、面包屑与分页条" },
  { id: "pixel", label: "像素图标、头像与双端工具", icon: "person", description: "60 个 8×8 像素图标、17 个后台线性图标、像素头像与电脑/手机布局判断工具" },
]

export const CATALOG: ComponentEntry[] = [
  // 0. Page Blocks & Shells
  { slug: "auth-card", title: "AuthBlock", zhTitle: "登录与注册页", category: "blocks", layer: "recipe", summary: "现成的登录/注册页：带左侧产品介绍栏（可关）、密码明文切换、第三方登录按钮和表单报错提示。", docKeys: ["AuthBlock"], related: ["app-shell", "field", "input", "alert"] },
  { slug: "settings-page", title: "SettingsBlock", zhTitle: "个人资料与设置页", category: "blocks", layer: "recipe", summary: "三页签设置页：包含像素头像挑选、基本资料修改、消息与声音开关、账号信息表和二次确认清空区。", docKeys: ["SettingsBlock"], related: ["app-shell", "tabs", "option-card", "switch"] },
  { slug: "admin-crud-page", title: "AdminCrudBlock", zhTitle: "后台成员审核与管理页", category: "blocks", layer: "recipe", summary: "按真实运营流程排的后台列表页：顶部待审核提醒、带人数的状态页签、搜索筛选与批量操作同卡、点行开右侧详情抽屉、新增弹窗带校验、拒绝可撤销、停用先确认。", docKeys: ["AdminCrudBlock"], related: ["admin-shell", "table", "stat", "fact-sheet"] },
  { slug: "status-page", title: "StatusBlock", zhTitle: "404 与异常状态页", category: "blocks", layer: "recipe", summary: "内置 404、403 无权限、500 报错、系统维护和空项目 5 种页面，自带请求路径与 Trace ID 一键复制条。", docKeys: ["StatusBlock"], related: ["empty", "notices", "panel"] },
  { slug: "app-shell", title: "AppShell", zhTitle: "前台双端页面外框", category: "blocks", layer: "recipe", summary: "电脑端是左侧深紫导航栏 + 顶栏；手机竖屏自动切换成吸顶标题栏 + 底部标签栏，里面的业务内容不用改。", docKeys: ["AppShell", "AppShellPhone"], related: ["auth-card", "settings-page", "sidebar", "use-mobile-layout"] },
  { slug: "admin-shell", title: "AdminShell", zhTitle: "管理后台外框", category: "blocks", layer: "recipe", summary: "深紫顶栏 + 深紫分组侧栏 + 暖白内容区的后台框架；手机端自动把侧栏收进左上角汉堡菜单抽屉。", docKeys: ["AdminShell"], related: ["admin-crud-page", "fact-sheet", "table"] },

  // 1. Actions
  { slug: "button", title: "Button", zhTitle: "按钮", category: "actions", layer: "ui", summary: "胶囊按钮，带 2px 深紫描边和实心阴影，按下去有压实的手感；电脑高 40px，手机高 48px。", docKeys: ["Button"], related: ["button-group", "toggle", "badge"] },
  { slug: "button-group", title: "ButtonGroup", zhTitle: "连排按钮组", category: "actions", layer: "ui", summary: "把几个按钮拼成一整条胶囊，两头保持圆弧，中间共用描边。", docKeys: ["Button"], related: ["button", "toggle-group"] },
  { slug: "toggle", title: "Toggle", zhTitle: "按压开关按钮", category: "actions", layer: "ui", summary: "点一下保持按下变青色、再点一下弹起的双态按钮，适合做筛选开关或工具栏按钮。", docKeys: ["ToggleGroup"], related: ["toggle-group", "button", "switch"] },
  { slug: "toggle-group", title: "ToggleGroup", zhTitle: "分段选择条", category: "actions", layer: "ui", summary: "并排几个短选项的单选/多选条：未选是暖灰，选中变青色，在手机上会自动平分整行宽度。", docKeys: ["ToggleGroup"], related: ["tabs", "toggle", "option-card"] },
  { slug: "kbd", title: "Kbd", zhTitle: "键盘按键标签", category: "actions", layer: "ui", summary: "展示 ⌘K、Esc 这类快捷键的小键帽样式，放进深色提示框里会自动反白。", docKeys: ["SmallParts"], related: ["command", "tooltip"] },

  // 2. Forms
  { slug: "field", title: "Field", zhTitle: "表单项包装器", category: "forms", layer: "ui", summary: "把字段标题、输入框、底部灰字说明和红字报错排整齐的容器；包住单选/多选框时自动变成带边框的选择卡。", docKeys: ["Field", "ChoiceCard"], related: ["input", "label", "option-card"] },
  { slug: "input", title: "Input", zhTitle: "单行输入框", category: "forms", layer: "ui", summary: "胶囊形单行输入框：固定 16px 字号（手机点击不自动放大），点进去边框加深；电脑高 40px，手机高 48px。", docKeys: ["Field"], related: ["input-group", "textarea", "field"] },
  { slug: "input-group", title: "InputGroup", zhTitle: "带前后缀输入框", category: "forms", layer: "ui", summary: "在输入框里塞放大镜图标、固定前缀文字、单位后缀或内嵌小按钮。", docKeys: ["InputGroup"], related: ["input", "button"] },
  { slug: "textarea", title: "Textarea", zhTitle: "多行文本框", category: "forms", layer: "ui", summary: "写长段简介或备注的多行输入框，用 16px 卡片圆角，拉高后四角不会变形。", docKeys: ["Field"], related: ["input", "field"] },
  { slug: "native-select", title: "NativeSelect", zhTitle: "原生下拉框", category: "forms", layer: "ui", summary: "和单行输入框一样高的原生 select 下拉框，在手机上点击直接调起系统自带滚轮，最省心。", docKeys: ["Field"], related: ["select", "input"] },
  { slug: "select", title: "Select", zhTitle: "自定义下拉框", category: "forms", layer: "ui", summary: "需要给下拉选项分组、加图标或统一跨浏览器弹出层样式时用的自定义下拉框。", docKeys: ["Select"], related: ["native-select", "combobox", "dropdown-menu"] },
  { slug: "combobox", title: "Combobox", zhTitle: "可搜索下拉框", category: "forms", layer: "ui", summary: "选项很多时可以边打字边筛选的下拉选择器，也支持多选。", docKeys: ["Select"], related: ["select", "command"] },
  { slug: "checkbox", title: "Checkbox", zhTitle: "复选框", category: "forms", layer: "ui", summary: "24px 圆角方框，勾上以后填满深紫色并打出粗白勾。", docKeys: ["Choices"], related: ["radio-group", "switch", "field"] },
  { slug: "radio-group", title: "RadioGroup", zhTitle: "单选框组", category: "forms", layer: "ui", summary: "24px 圆盘单选框；和 FieldLabel 搭配就能直接做出整块可点的单选卡片。", docKeys: ["Choices", "ChoiceCard"], related: ["option-card", "checkbox", "toggle-group"] },
  { slug: "switch", title: "Switch", zhTitle: "拨动开关", category: "forms", layer: "ui", summary: "48×24 胶囊开关：关着是暖灰，打开变青色配 2px 深紫描边，开和关一眼能分清。", docKeys: ["Choices"], related: ["checkbox", "toggle"] },
  { slug: "slider", title: "Slider", zhTitle: "拖动滑块", category: "forms", layer: "ui", summary: "粗轨道配 24px 描边大圆钮的数值拖动条。", docKeys: ["SliderProgress"], related: ["progress", "number-stepper"] },
  { slug: "input-otp", title: "InputOTP", zhTitle: "验证码分格输入", category: "forms", layer: "ui", summary: "一格填一位数字的 48px 短信/邮箱验证码输入框。", docKeys: ["InputGroup"], related: ["input", "field"] },
  { slug: "calendar", title: "Calendar", zhTitle: "日历选择面板", category: "forms", layer: "ui", summary: "一般放进 Popover 气泡里做日期选择，选中的那天用青色胶囊标出。", docKeys: ["DatePicker"], related: ["popover", "input"] },
  { slug: "label", title: "Label", zhTitle: "字段标题", category: "forms", layer: "ui", summary: "14px 粗体标签，关联输入框或开关后，点文字也能直接聚焦或切换。", docKeys: ["Field", "Choices"], related: ["field", "checkbox", "switch"] },
  { slug: "form", title: "Form", zhTitle: "表单校验包装", category: "forms", layer: "ui", summary: "对接 react-hook-form 等校验库时，帮输入框自动关联报错文案与红框状态。", docKeys: ["Field"], related: ["field", "input"] },
  { slug: "number-stepper", title: "NumberStepper", zhTitle: "数字步进器", category: "forms", layer: "plum", summary: "左右带加减号的整数调节器（支持手输、上下方向键和单位后缀），比浏览器自带的数字微调小箭头好按得多。", docKeys: ["NumberStepper"], related: ["input", "slider", "field"] },
  { slug: "rating", title: "Rating", zhTitle: "点选评分器", category: "forms", layer: "plum", summary: "可点击、可悬停预览的像素评分条，支持星星、爱心、火苗三种图标和每档文字说明。", docKeys: ["Rating"], related: ["marks", "pixel-icon", "field"] },
  { slug: "tag-input", title: "TagInput", zhTitle: "多标签输入框", category: "forms", layer: "plum", summary: "敲回车或逗号就把词变成小胶囊标签，按退格键删掉最后一个，底下还能挂一排推荐标签点一下就加进去。", docKeys: ["TagInput"], related: ["input", "combobox", "badge"] },
  { slug: "dropzone", title: "Dropzone", zhTitle: "文件拖拽上传框", category: "forms", layer: "plum", summary: "把文件拖进来或点一下选本地文件，自带格式和文件大小限制检查，下面列出已选文件并能随时删掉。", docKeys: ["Dropzone"], related: ["empty", "field", "button"] },

  // 3. Layout & Panels
  { slug: "panel", title: "Panel · Inset", zhTitle: "常用内容面板", category: "layout", layer: "plum", summary: "写页面最常用的带标题白底卡片（2px 深紫描边 + 4px 阴影），支持右上角放操作按钮、表格贴边以及内嵌灰底说明块 Inset。", docKeys: ["Panel"], related: ["card", "table", "stat"] },
  { slug: "card", title: "Card", zhTitle: "基础白底卡片", category: "layout", layer: "ui", summary: "需要自己自由排头部、正文和底栏时用的基础卡片容器（Panel 就是基于它封的快捷版）。", docKeys: ["Card"], related: ["panel", "entry-tile"] },
  { slug: "option-card", title: "OptionCard · OptionGroup", zhTitle: "多列选项卡片", category: "layout", layer: "plum", summary: "用来选模式、选套餐的多列卡片：没选时淡灰细边，点中后立刻加上 2px 深紫描边、浅青底色和硬阴影。", docKeys: ["OptionCard"], related: ["picker-row", "swipe-sheet", "radio-group"] },
  { slug: "picker-row", title: "PickerRow", zhTitle: "手机折叠选择行", category: "layout", layer: "plum", summary: "手机屏幕窄、摆不下好几张大图选项卡时，收成一行“当前已选”，点开再进全屏左右滑选。", docKeys: ["PickerRow"], related: ["swipe-sheet", "option-card"] },
  { slug: "entry-tile", title: "EntryTile", zhTitle: "大图功能入口卡", category: "layout", layer: "plum", summary: "首页常用的图文入口方卡，右上角能挂数字角标，鼠标移上去会轻轻上浮。", docKeys: ["EntryTile"], related: ["panel", "note-pin", "pixel-avatar"] },
  { slug: "accordion", title: "Accordion", zhTitle: "折叠问答列表", category: "layout", layer: "ui", summary: "点标题展开详情、再点收起的多行折叠列表，常用于常见问题（FAQ）或分组设置。", docKeys: ["Accordion"], related: ["collapsible", "panel"] },
  { slug: "collapsible", title: "Collapsible", zhTitle: "单块展开/收起", category: "layout", layer: "ui", summary: "把不常用的高级筛选项或补充内容先收起来，点按钮再展开。", docKeys: ["Accordion"], related: ["accordion"] },
  { slug: "resizable", title: "Resizable", zhTitle: "可拖拽分栏", category: "layout", layer: "ui", summary: "按住中间分隔条左右（或上下）拖动，自由调整两边面板的宽度比例。", docKeys: [], related: ["panel", "scroll-area"] },
  { slug: "scroll-area", title: "ScrollArea", zhTitle: "定高滚动盒", category: "layout", layer: "ui", summary: "给固定高度的列表加统一好看的细滚动条，避免 Windows 上出现粗灰原生滚动条。", docKeys: [], related: ["panel", "list-row"] },
  { slug: "separator", title: "Separator", zhTitle: "细分隔线", category: "layout", layer: "ui", summary: "1px 浅灰横线或竖线，用来在卡片内部隔开不同段落。", docKeys: ["SmallParts"], related: ["panel", "card"] },
  { slug: "aspect-ratio", title: "AspectRatio", zhTitle: "固定比例容器", category: "layout", layer: "ui", summary: "不管外层多宽，始终锁死 16:9 或 1:1 比例的盒子，适合放封面图或画布。", docKeys: [], related: ["card", "entry-tile"] },
  { slug: "direction", title: "Direction", zhTitle: "文字排版方向", category: "layout", layer: "ui", summary: "需要兼容阿拉伯语等从右往左（RTL）界面时包在最外层的配置组件。", docKeys: [], related: ["app-shell"] },

  // 4. Data Display & Charts
  { slug: "table", title: "Table", zhTitle: "数据表格", category: "data", layer: "ui", summary: "灰底粗体表头 + 14px 正文行，手机端自动收紧单元格留白；放进 Panel flush 里能直接贴齐卡片边缘。", docKeys: ["Table"], related: ["panel", "pagination", "marks"] },
  { slug: "list-row", title: "List · ListRow", zhTitle: "人员与记录列表", category: "data", layer: "plum", summary: "左边头像、中间名字加小号 ID、右边操作按钮的标准列表行，做通讯录或动态列表很省事。", docKeys: ["ListRow"], related: ["item", "pixel-avatar", "marks"] },
  { slug: "item", title: "Item", zhTitle: "通用列表项容器", category: "data", layer: "ui", summary: "想自由组合列表行的图标、双行文字和右侧按钮时用的底层排版组件。", docKeys: ["ListRow"], related: ["list-row"] },
  { slug: "fact-sheet", title: "FactSheet · PageTitle", zhTitle: "属性键值表与后台标题", category: "data", layer: "plum", summary: "详情页或抽屉里展示“字段名 + 值”的双列灰底表格 FactSheet，以及带粉色小方块的后台页面大标题 PageTitle。", docKeys: ["FactSheet"], related: ["admin-shell", "badge", "panel"] },
  { slug: "stat", title: "StatTile · StatCard", zhTitle: "统计数字块与指标卡", category: "data", layer: "plum", summary: "展示大号粗体核心指标：StatTile 适合在面板里并排摆三格，StatCard 适合做独立指标卡片，格子变窄会自动缩字防换行。", docKeys: ["Stats"], related: ["charts", "panel", "badge"] },
  { slug: "charts", title: "RadarChart · BarList · ColumnChart", zhTitle: "轻量小图表（免装图表库）", category: "data", layer: "plum", summary: "纯 SVG/HTML 写的六维雷达图、横向排行条和每日柱状图，不引第三方大图库，手机端也能自适应缩放。", docKeys: ["Charts"], related: ["chart", "stat", "panel"] },
  { slug: "chart", title: "Chart (Recharts)", zhTitle: "复杂折线/多系列图表", category: "data", layer: "ui", summary: "需要画复杂折线图或堆叠图时用的 Recharts 包装器，已经配好了 Plum 的五种图表颜色和描边悬浮框。", docKeys: ["Charts"], related: ["charts", "stat"] },
  { slug: "badge", title: "Badge", zhTitle: "状态与分类徽章", category: "data", layer: "ui", summary: "20px 高的小胶囊标签，内置青色、暖灰、深紫、蓝、绿、黄、粉和红底未读数字（count）等 13 种配色。", docKeys: ["Badge"], related: ["marks", "button"] },
  { slug: "avatar", title: "Avatar", zhTitle: "真实照片头像框", category: "data", layer: "ui", summary: "用来放用户上传照片的 12px 圆角方框（带 2px 深紫描边），图片加载失败时自动回退显示首字。", docKeys: ["Avatar"], related: ["pixel-avatar", "list-row"] },
  { slug: "carousel", title: "Carousel", zhTitle: "卡片轮播", category: "data", layer: "ui", summary: "带左右切换按钮与页码圆点的横向卡片轮播，电脑并排看多张、手机自动切单张。", docKeys: [], related: ["swipe-sheet", "card"] },
  { slug: "empty", title: "Empty", zhTitle: "空数据提示块", category: "data", layer: "ui", summary: "列表没数据或搜不到结果时的占位块：像素方框图标 + 一句话说明现状 + 下一步操作按钮。", docKeys: ["Empty"], related: ["skeleton", "spinner"] },

  // 5. Feedback & Marks
  { slug: "alert", title: "Alert", zhTitle: "页内提示框", category: "feedback", layer: "ui", summary: "摆在表单或页面上方的醒目提示框（带 2px 深紫描边和 4px 阴影），分普通提醒和红底报错两种。", docKeys: ["Alert"], related: ["notices", "sonner"] },
  { slug: "notices", title: "Notices (5 组件)", zhTitle: "悬浮提醒条与手机底栏", category: "feedback", layer: "plum", summary: "打包了 5 个常用提醒件：顶栏计时胶囊 LiveChip、奶油黄提醒条 FloatingNotice、倒计时邀请卡 PopupCard、手机底部主操作条 ActionBar 和整屏提示页 FullscreenNotice。", docKeys: ["Notices", "FullscreenNotice"], related: ["app-shell", "alert", "sonner"] },
  { slug: "marks", title: "Marks (6 组件)", zhTitle: "状态圆点、等级与搜索高亮", category: "feedback", layer: "plum", summary: "列表和表格里常塞的小零件：在线绿点 StatusDot、九级徽章 LevelBadge、只读星级 Stars、分类色块 ColorSquares、搜索命中标黄 Highlight 和双行单元格 CellStack。", docKeys: ["Marks"], related: ["badge", "table", "list-row"] },
  { slug: "note-pin", title: "NotePin", zhTitle: "原型待定批注钉", category: "feedback", layer: "plum", summary: "画产品原型时钉在界面上的黄色数字小圆钉，点一下弹出“这里规则还没定”的说明卡片。", docKeys: ["NotePin"], related: ["popover", "tooltip", "entry-tile"] },
  { slug: "sonner", title: "Sonner (Toaster)", zhTitle: "顶部轻提示 (Toast)", category: "feedback", layer: "ui", summary: "点完保存或复制后在屏幕顶部弹一下就自动消失的轻提示条（白底 + 2px 描边 + 小阴影）。", docKeys: ["Toast"], related: ["alert", "notices"] },
  { slug: "toast", title: "Toast (Base)", zhTitle: "Base UI 轻提示", category: "feedback", layer: "ui", summary: "选 Base UI 版本时配套的原生轻提示组件，外观和 Sonner 一致。", docKeys: ["Toast"], related: ["sonner"] },
  { slug: "progress", title: "Progress", zhTitle: "进度条", category: "feedback", layer: "ui", summary: "8px 粗的圆头青色进度条，用来展示任务完成百分比或配额占用。", docKeys: ["SliderProgress"], related: ["slider", "spinner"] },
  { slug: "skeleton", title: "Skeleton", zhTitle: "加载占位灰块", category: "feedback", layer: "ui", summary: "接口还没返回数据时先占住位置的暖灰呼吸色块，免得页面突然跳动。", docKeys: ["SmallParts"], related: ["spinner", "empty"] },
  { slug: "spinner", title: "Spinner", zhTitle: "转圈加载图标", category: "feedback", layer: "ui", summary: "塞进提交按钮里（如“正在保存…”）或页面中央的小转圈加载图标。", docKeys: ["SmallParts"], related: ["button", "skeleton"] },

  // 6. Overlays
  { slug: "dialog", title: "Dialog", zhTitle: "弹窗对话框", category: "overlays", layer: "ui", summary: "电脑上是屏幕正中的描边弹窗；到了手机竖屏会自动改成从屏幕底部贴边滑出，按钮平分底部宽度。", docKeys: ["Dialog"], related: ["alert-dialog", "sheet", "swipe-sheet"] },
  { slug: "alert-dialog", title: "AlertDialog", zhTitle: "危险操作确认框", category: "overlays", layer: "ui", summary: "删除、清空、停用账号前弹出的二次确认框：取消键故意做成低调无框，防止手滑点错。", docKeys: ["AlertDialog"], related: ["dialog", "button"] },
  { slug: "sheet", title: "Sheet", zhTitle: "侧边/底部滑出抽屉", category: "overlays", layer: "ui", summary: "从屏幕右侧、左侧或底部滑出的大面板，适合放后台行详情、复杂筛选或手机导航菜单。", docKeys: ["Sheet"], related: ["drawer", "dialog"] },
  { slug: "drawer", title: "Drawer", zhTitle: "下滑手势底部抽屉", category: "overlays", layer: "ui", summary: "手机端常用的底部弹层，顶部带小横条，按住往下拉就能顺手关掉。", docKeys: ["Sheet"], related: ["sheet", "swipe-sheet"] },
  { slug: "swipe-sheet", title: "SwipeSheet", zhTitle: "全屏左右滑选层", category: "overlays", layer: "plum", summary: "配合手机端 PickerRow 用的全屏大图卡片选择器，左右划动挑选项、点底栏确认。", docKeys: ["SwipeSheet"], related: ["picker-row", "option-card"] },
  { slug: "popover", title: "Popover", zhTitle: "点击弹出气泡卡", category: "overlays", layer: "ui", summary: "点按钮后在旁边冒出来的小浮层（不遮挡背景），常用来装日历面板或快捷筛选。", docKeys: ["Popover"], related: ["dropdown-menu", "tooltip", "calendar"] },
  { slug: "hover-card", title: "HoverCard", zhTitle: "悬停资料名片", category: "overlays", layer: "ui", summary: "鼠标停在用户名或链接上时浮出来的迷你资料卡。", docKeys: ["Popover"], related: ["popover", "tooltip"] },
  { slug: "tooltip", title: "Tooltip", zhTitle: "悬停文字小提示", category: "overlays", layer: "ui", summary: "鼠标移到图标按钮或置灰按钮上时冒出的一句话深紫小气泡，用来解释按钮干嘛用或为什么不能点。", docKeys: ["Popover"], related: ["note-pin", "kbd"] },
  { slug: "command", title: "Command", zhTitle: "快捷搜索命令框 (⌘K)", category: "overlays", layer: "ui", summary: "按 ⌘K 呼出的全局搜索与跳转列表，支持键盘上下键飞快选条目。", docKeys: ["Command"], related: ["dialog", "combobox", "kbd"] },

  // 7. Navigation
  { slug: "tabs", title: "Tabs", zhTitle: "胶囊页签", category: "navigation", layer: "ui", summary: "灰底凹槽里的胶囊切换条，点中哪项哪项变青色；手机竖屏下会自动拉满整行。", docKeys: ["Tabs"], related: ["toggle-group", "panel"] },
  { slug: "sidebar", title: "Sidebar", zhTitle: "左侧深紫导航栏", category: "navigation", layer: "ui", summary: "Plum 标志性的深紫色左侧导航栏，当前所在页面用亮青色胶囊标出，也支持折叠成窄图标栏。", docKeys: ["AppShell"], related: ["app-shell", "navigation-menu"] },
  { slug: "dropdown-menu", title: "DropdownMenu", zhTitle: "下拉操作菜单", category: "navigation", layer: "ui", summary: "点“更多”按钮弹出的操作菜单，带 2px 深紫描边和阴影，支持快捷键提示、勾选和红字删除项。", docKeys: ["DropdownMenu"], related: ["context-menu", "menubar", "popover"] },
  { slug: "context-menu", title: "ContextMenu", zhTitle: "右键菜单", category: "navigation", layer: "ui", summary: "在卡片或表格行上点鼠标右键弹出的操作菜单，外观和下拉菜单一样。", docKeys: ["DropdownMenu"], related: ["dropdown-menu"] },
  { slug: "menubar", title: "Menubar", zhTitle: "顶部多级菜单栏", category: "navigation", layer: "ui", summary: "类似桌面软件顶部的“文件 / 编辑 / 视图”横排多级菜单条。", docKeys: ["DropdownMenu"], related: ["dropdown-menu", "navigation-menu"] },
  { slug: "navigation-menu", title: "NavigationMenu", zhTitle: "官网顶部展开导航", category: "navigation", layer: "ui", summary: "适合产品首页顶栏、鼠标移上去展开大块图文二级菜单的导航条。", docKeys: [], related: ["menubar", "tabs"] },
  { slug: "breadcrumb", title: "Breadcrumb", zhTitle: "面包屑导航", category: "navigation", layer: "ui", summary: "详情页顶部的“首页 / 成员管理 / 周予安”层级路径条，方便点回上一级。", docKeys: [], related: ["admin-shell", "pagination"] },
  { slug: "pagination", title: "Pagination", zhTitle: "翻页条", category: "navigation", layer: "ui", summary: "表格底部的上一页、页码、下一页按钮条，统一用 32px 小号胶囊按钮。", docKeys: ["Pagination"], related: ["table", "button"] },

  // 8. Pixel Assets & Layout Utilities
  { slug: "pixel-icon", title: "PixelIcon · LineIcon · PixelArt", zhTitle: "60 个像素图标与后台线性图标", category: "pixel", layer: "plum", summary: "前台用的 60 个 8×8 像素小图标（按 8/16/24/32 倍数显示）和后台用的 17 个 24×24 线性图标。", docKeys: ["PixelIcons"], related: ["pixel-avatar", "app-shell", "admin-shell"] },
  { slug: "pixel-avatar", title: "PixelAvatar · AvatarStack", zhTitle: "像素头像与头像叠放", category: "pixel", layer: "plum", summary: "内置 8 款 16×16 像素画头像、4 款会动的像素恐龙头像，没图时还能自动生成后台首字方块头像。", docKeys: ["Avatar"], related: ["avatar", "pixel-icon", "list-row"] },
  { slug: "use-mobile-layout", title: "useMobileLayout · LayoutScope · DeviceFrame", zhTitle: "电脑/手机布局切换工具", category: "pixel", layer: "plum", summary: "判断当前该显示电脑版还是手机竖屏版的 Hook，以及能在电脑网页上局部模拟手机画面的包装容器。", docKeys: ["AppShellPhone"], related: ["app-shell", "dialog"] },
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
