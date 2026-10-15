# 在新项目里使用

Plum Pixel 以 **shadcn 仓库**的形式分发：组件代码装进你的项目，归你所有，想改就改。仓库就是 [koch3092/plum-pixel-kit](https://github.com/koch3092/plum-pixel-kit) 里的 `registry/` 文件夹，通过 GitHub raw 访问：

```
https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/{style}/{name}.json
```

换了仓库地址，就改仓库里的 `plum.config.json`，再 `npm run build`、推送（见仓库 README）。

## 1. 新建项目

```bash
npx shadcn@latest create -n my-app -t vite -b base \
  --preset https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json
cd my-app
npx shadcn add @plum/starter --overwrite
npx shadcn add @plum/app-shell @plum/admin-shell    # 需要页面外壳时
```

想用 Radix：把 `-b base` 换成 `-b radix`，把地址里的 `base-nova` 换成 `radix-nova`。

- `--preset` 指向 Plum 自己的预设，项目从第一行就是 Plum：`components.json` 里已经登记好 `@plum` 仓库，`index.css` 里是 `--pp-*` 设计值、指向它们的 shadcn 变量、Plum 的字体和圆角、`mobile:` 变体、`pp-stat` 这类字号工具类。不会装 Geist 字体。
- `@plum/starter` = 32 个常用组件 + 全部组合组件。要加 `--overwrite`，因为模板已经放了一个原版的 `button.tsx`。
- 其他 shadcn 组件同名可装，都已是 Plum 的样子：`npx shadcn add @plum/command @plum/drawer`。
- 装完以后：`src/components/ui/` 是 Plum 风格的 shadcn 组件，`src/components/plum/` 是组合组件，`src/components/recipes/` 是外壳。

需要 **React 19**（模板默认就是）。实测 React 18 下，Radix 版用 `asChild` 打开的菜单、浮层会飞到屏幕外；Base UI 版看起来正常，但 React 会警告 ref 丢失。

## 2. 根部放两样东西

```tsx
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"

<TooltipProvider>
  <App />
  <Toaster position="top-center" />
</TooltipProvider>
```

模板自带的 `ThemeProvider` 会跟随系统切换深色模式。Plum 目前只有浅色：深色模式下颜色和浅色完全一样，所以留着它或删掉都可以。

## 3. 写页面

```tsx
import { Button } from "@/components/ui/button"
import { Panel } from "@/components/plum/panel"
import { OptionCard, OptionGroup } from "@/components/plum/option-card"
import { AppShell } from "@/components/recipes/app-shell"

<AppShell title="开始专注" nav={NAV} active="focus" onNavigate={go}>
  <div className="grid grid-cols-[1fr_340px] gap-6 mobile:grid-cols-1 mobile:gap-3">
    <Panel title="选择模式">
      <OptionGroup label="专注" columns={3}>
        <OptionCard title="深度专注" description="50 分钟 · 休息 10 分钟" selected onSelect={…} />
      </OptionGroup>
    </Panel>
    <Panel title="已选：深度专注">
      <Button size="lg" className="w-full shadow-pixel">开始专注</Button>
    </Panel>
  </div>
</AppShell>
```

常用写法：`bg-primary text-primary-foreground`、`border-2 border-ink`、`shadow-pixel` / `shadow-pixel-sm`、`rounded-2xl`（就是 Plum 的 16px）、`text-muted-foreground`、`pp-stat` / `pp-body-sm`（字号）、`mobile:p-3`。

## 已经在用 shadcn 的项目

```bash
git commit -am "before plum"      # 先提交，方便对比和回退
npx shadcn apply https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json --only theme,font
npx shadcn add @plum/button --diff         # 先看某个组件会改成什么样
npx shadcn add @plum/starter --overwrite   # 再整体换成 Plum 版
```

- `apply … --only theme,font` 只换颜色、字体和圆角，不动你的组件文件；同时把 `components.json` 的风格设成 `base-nova`（Radix 项目用 `radix-nova` 的地址），并登记 `@plum` 仓库。原来是 vega、maia 等其他预设的项目也一样，实测装完和新建的项目一模一样。
- `--overwrite` 会丢掉你在这些组件文件里的修改，所以先提交、先 `--diff`。
- 不要用 `npx shadcn add @plum/theme` 代替 `apply`：`add` 不会改项目里已有的字体和圆角，只会补上缺的。

## 更新 Plum

在仓库里改完、`npm run build`、`npm run verify`、推送以后：

- 组件：`npx shadcn add @plum/<名字> --overwrite`
- 颜色、字体、圆角：`npx shadcn apply <init.json 的地址> --only theme,font`

## 用 Ant Design 6 的项目

```tsx
import "./plum-pixel/tokens.css"
import "./plum-pixel/plum-antd.css"
import { PlumAntd } from "./plum-pixel/plum-antd"

<PlumAntd><App /></PlumAntd>
```

antd 自己的组件就是 Plum 的样子（详见 antd.md）。组合组件和外壳是 shadcn 版的，antd 项目里用不了。

## 只用 Tailwind 或纯 CSS

- Tailwind 4：在 `@import "tailwindcss"` 之后依次引入 `tokens.css` 和 `adapters/tailwind-v4.css`，然后 `bg-primary bg-primary/30 text-ink-muted rounded-btn shadow-pixel font-sans mobile:p-3` 都指向 Plum 的变量。
- Tailwind 3：`presets: [require("./tailwind.preset.cjs")]`。
- 纯 CSS：引入 `tokens.css`，自己写 `var(--pp-*)`。

`color-mix()` 需要 Chrome 111 / Safari 16.2 / Firefox 113 以上。
