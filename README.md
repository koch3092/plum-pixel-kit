# Plum Pixel

一套温暖、清楚、带一点像素游戏味的界面语言：奶油色纸面、2px 李子紫墨线、右下不模糊的硬投影、8×8 像素图标。它以 **shadcn 仓库**的形式发布：一条命令新建的 React 项目，从第一行起就是这个样子。

![电脑和手机竖屏上的同一个页面](docs/images/hero.png)

## 用在哪种项目里

| 你的项目 | 怎么接 | 得到什么 |
|---|---|---|
| 新的 shadcn 项目（Base UI 或 Radix） | `create --preset` + `add @plum/starter`（见下） | 主题、50 多个 Plum 风格的 shadcn 组件、组合组件、页面外壳 |
| 已经在用 shadcn 的项目 | `apply --only theme,font` + 逐个 `add --overwrite` | 同上，可以一个组件一个组件地换 |
| Ant Design 6 | `<PlumAntd>` 包住应用（[docs/antd.md](docs/antd.md)） | antd 自己的组件换成 Plum 的样子；没有组合组件 |
| 只用 Tailwind 或纯 CSS | `tokens/tokens.css` + `adapters/tailwind-v4.css` | 颜色、圆角、投影、字号变量，自己写 |

## 新项目：三条命令

```bash
npx shadcn@latest create -n my-app -t vite -b base \
  --preset https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json
cd my-app
npx shadcn add @plum/starter --overwrite
```

- 用 Radix：`-b base` 换成 `-b radix`，地址里的 `base-nova` 换成 `radix-nova`。
- 页面外壳另装：`npx shadcn add @plum/app-shell @plum/admin-shell`。其他 shadcn 组件同名可装，例如 `@plum/command`。
- 需要 React 19、Tailwind 4、shadcn CLI 4.x（模板默认就是）。
- 根部放 `<TooltipProvider>` 和 `<Toaster />`，完整步骤见 [docs/getting-started.md](docs/getting-started.md)。

## 已有项目

```bash
git commit -am "before plum"    # 先提交，方便对比和回退
npx shadcn apply https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json --only theme,font
npx shadcn add @plum/button --diff          # 先看会改成什么样
npx shadcn add @plum/starter --overwrite
```

`apply` 只换颜色、字体、圆角，并登记 `@plum` 仓库，不动组件文件；`--overwrite` 会覆盖你对这些组件的修改。

## 写页面时的约定

给自己，也给在项目里写代码的 AI 助手。

| 要什么 | 用什么 |
|---|---|
| 按钮、输入框、弹窗、表格… | `@/components/ui/*`（已是 Plum 风格的 shadcn 组件） |
| 面板、选项卡片、统计块、像素图标和头像、批注圆钉… | `@/components/plum/*`（[组件地图](docs/README.md#组件地图)） |
| 页面外壳 | `@/components/recipes/app-shell`（用户端，自带手机版）、`admin-shell`（后台） |
| 颜色 | 语义 class：`bg-primary`、`text-muted-foreground`、`border-ink`、`bg-cream`；或 `var(--pp-*)`。不写死色值 |
| 浮起的一层 | `shadow-pixel`（面板、弹窗）、`shadow-pixel-sm`（选中项、Toast）。只有这两档 |
| 圆角、字号 | `rounded-2xl` 等就是 Plum 的值；字号用 `pp-stat`、`pp-body-sm` 这类工具类 |
| 手机竖屏 | `mobile:` 前缀，例如 `grid-cols-[1fr_340px] mobile:grid-cols-1` |

几条从原则推出来的规则：墨线定形、颜色表意；每屏一个主按钮；电脑和手机用同一套组件、换外壳和排布；只有浅色，不写 `dark:`。为什么这样、什么时候用哪个，见 [docs/README.md](docs/README.md) 和 [docs/layout.md](docs/layout.md)。

![一部分组件](docs/images/components.png)

## 它是怎么做出来的

可以把它看成一个自己托管的软件源：`tokens.json` 是唯一的设计来源，构建把它和 shadcn 的源码编译成一份仓库，GitHub 负责分发，shadcn CLI 是安装器。和 npm 包不同的是，装进项目的是**源码**，装完就归你的项目所有。

```mermaid
flowchart LR
  T[tokens.json] --> TH[主题 + 预设 init.json]
  S[shadcn 源码<br/>Base UI / Radix] --> C[编译]
  P[Plum 风格 plum.css<br/>+ 改过的原件 codemods.ts] --> C
  C --> UI[Plum 版 shadcn 组件]
  CP[组合组件 + 页面外壳] --> R
  TH --> R[registry/r/base-nova<br/>registry/r/radix-nova]
  UI --> R
  R -->|GitHub raw| CLI[shadcn CLI] --> APP[你的项目 src/]
```

几个关键的“为什么”：

| 决定 | 原因 → 结果 |
|---|---|
| 改的是 shadcn 的**风格**，不只是主题 | 主题只是一组颜色变量；墨线、硬投影、胶囊形状、电脑 40px / 手机 48px 的控件写在每个组件的 class 里 → 用 shadcn 自己编译风格的方法（样式钩子 `cn-*`），把 Plum 风格编译进每个组件 |
| 新项目从**预设** `init.json` 开始 | `shadcn add` 只补缺的变量、从不改已有的；`create` 默认会写入 Geist 字体和 shadcn 的圆角 → 预设让 `create` / `apply` 一次写入 Plum 的整套主题 |
| Base UI、Radix **各编译一份** | 两个底座的组件源码不同 → 同一份风格编译两次，地址里的 `{style}` 自动选对的那份；组合组件只用两边写法一样的组件，一份文件两边都能用 |
| **只有浅色** | Plum 还没有深色设计，而 shadcn 模板会跟随系统开深色 → 深色模式的变量指向同样的值，编译时去掉组件里的 `dark:` class |
| `registry/` **提交进仓库** | GitHub raw 就是分发服务器 → 构建产物必须在仓库里，改完要 build 再推 |

## 改设计

| 想改什么 | 改哪里 |
|---|---|
| 颜色、字号、间距、圆角、投影 | `tokens/tokens.json` |
| 某个 shadcn 组件的形状 | `adapters/shadcn/plum.css`（按钩子名，例如 `.cn-button-variant-default`） |
| 风格够不着的地方（class 写死在组件里） | `adapters/shadcn/codemods.ts` |
| 组合组件 / 页面外壳 | `adapters/shadcn/components/plum/`、`…/recipes/` |
| antd 的外观 | `adapters/antd/` |
| 仓库换了地址 | `plum.config.json` |

```bash
npm install
npm run setup    # 只需一次：拉 shadcn 源码到 vendor/（固定在验证过的版本）
npm run build    # 生成 tokens.css、主题和预设、两个底座的组件、registry/
npm run verify   # 用真实的 shadcn CLI 新建 Base UI 和 Radix 项目、装上 Plum、严格类型检查、构建
git add -A && git commit -m "…" && git push
```

然后在用到的项目里：组件 `npx shadcn add @plum/<名字> --overwrite`；颜色、字体、圆角 `npx shadcn apply <init.json 地址> --only theme,font`。

- `registry/`、`tokens/tokens.css`、`adapters/shadcn/theme.css` 是构建生成的，别手改。
- shadcn 升级后，改过的原件对不上时构建会停下，并指出是哪个文件哪一条（[docs/shadcn.md](docs/shadcn.md)）。
- `npm run verify -- --registry <地址>` 测已经推上去的那份。
- claude.ai 上的 Design System 页面是预览，和这里用同一份 `tokens.json`；改了一边，另一边也要同步。

## 验证过什么

| 检查 | 结果 |
|---|---|
| 新项目：`create --preset` → `add @plum/starter` + 外壳 → 模板自带的严格 TypeScript 检查 → 构建（Base UI、Radix） | 通过（`npm run verify`） |
| 两个底座的电脑、手机、后台截图 | 逐像素一致 |
| 深色模式 vs 浅色 | 逐像素一致 |
| 已有项目（vega 预设的 Radix 项目）`apply` + `add --overwrite` | 和新建的项目逐像素一致 |
| 在空目录里重新构建 | 输出和仓库里的逐字节一致 |

## 限制

- 只有浅色。
- 需要 React 19：React 18 下 Radix 版用 `asChild` 打开的浮层会跑到屏幕外，Base UI 版会报 ref 丢失的警告。
- 仓库要公开：`create --preset` 和 `apply` 取预设时不能带令牌。
- antd 适配器的差距：页签是下划线样式、开关配色相反、滑块已选段偏细、`Tag` 用 antd 自己的色板（[docs/antd.md](docs/antd.md)）。

## 目录

| 路径 | 内容 |
|---|---|
| `tokens/` | `tokens.json`（设计值的唯一来源）、`tokens.css`（生成） |
| `adapters/shadcn/` | Plum 风格、改过的原件、组合组件、外壳；`theme.css`（生成，参考用） |
| `adapters/antd/`、`adapters/tailwind-*` | antd 6 适配器、Tailwind 4 映射、Tailwind 3 预设 |
| `registry/` | 构建好的 shadcn 仓库（生成） |
| `docs/` | 设计原则和组件地图（README）、上手、布局、shadcn 构建细节、antd、每个组件的用法 |
| `assets/` | 像素图标、线性图标、像素头像、恐龙精灵图（第三方，署名见 `Characters/CREDITS.md`）、虚构产品「小行星」的标识示例 |
| `build/` | 构建和验证脚本 |

## 来源

- 组件源码来自 [shadcn/ui](https://github.com/shadcn-ui/ui)（MIT），`build/shadcn-src/` 里的风格编译函数也是。
- 恐龙精灵图来自 Arks 的 [Dino Characters](https://arks.itch.io/dino-characters)：可以用于任何用途，条件是正确署名、公开分享时 @ArksDigital。条款记录和署名写法见 [assets/Characters/CREDITS.md](assets/Characters/CREDITS.md)；用到产品里时把它和图片一起拷过去。
- 文档和示例里的产品「小行星」是虚构的。
