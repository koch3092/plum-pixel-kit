# 在项目里接入 Plum Pixel

Plum Pixel 的所有组件都是直接把源码装进你自己的项目里（位于 `src/components/`），没有黑盒依赖，装完想怎么改都行。线上静态源就是 [koch3092/plum-pixel-kit](https://github.com/koch3092/plum-pixel-kit) 仓库里的 `registry/` 目录：

```
https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/{style}/{name}.json
```

如果你 fork 到了自己的仓库，改一下根目录 `plum.config.json` 里的地址再跑 `npm run build` 即可。

## 1. 新建项目

```bash
npx shadcn@latest create -n my-app -t vite -b base \
  --preset https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json
cd my-app
npx shadcn add @plum/starter --overwrite
npx shadcn add @plum/app-shell @plum/admin-shell    # 需要前后台页面框架时再装
```

习惯用 Radix 的话，把 `-b base` 改成 `-b radix`，地址里的 `base-nova` 改成 `radix-nova`。

- `--preset` 会在初始化时一次性配好 `components.json` 的 `@plum` 源，并把全套 `--pp-*` 颜色尺寸变量、系统字体、圆角和 `mobile:` 变体写进 `index.css`（不会装默认模板的 Geist 英文字体）。
- `@plum/starter` 打包了 32 个最常用的基础组件和全部 20 个扩展组件；记得加 `--overwrite` 覆盖模板自带的初始 `button.tsx`。
- 现成页面模板可以按需单独装：`npx shadcn add @plum/auth-card @plum/settings-page @plum/admin-crud-page @plum/status-page`。
- 装好后的目录很清楚：`src/components/ui/` 是基础组件，`src/components/plum/` 是扩展组件，`src/components/recipes/` 是页面框架和整页模板。
- 需要 **React 19**（Vite 新建模板默认就是）。

## 2. 在根组件挂上 Tooltip 和 Toast

```tsx
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"

<TooltipProvider>
  <App />
  <Toaster position="top-center" />
</TooltipProvider>
```

## 3. 开始写页面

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

## 已有 shadcn 老项目怎么迁移

```bash
git commit -am "before plum"      # 先提交干净，方便看 diff 和回退
npx shadcn apply https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json --only theme,font
npx shadcn add @plum/button --diff         # 先看单个组件改动对比
npx shadcn add @plum/starter --overwrite   # 确认没问题再批量覆盖
```

- `apply … --only theme,font` 只更新配色、字体、圆角并登记 `@plum` 地址，不会碰你现有的组件代码。
- 不要拿 `npx shadcn add @plum/theme` 代替 `apply`——`add` 命令不会覆盖项目里已经存在的字体和圆角变量。

## Ant Design 6 项目怎么用

```tsx
import "./plum-pixel/tokens.css"
import "./plum-pixel/plum-antd.css"
import { PlumAntd } from "./plum-pixel/plum-antd"

<PlumAntd><App /></PlumAntd>
```

把这三样引进来包住应用，antd 自己的按钮、输入框、表格和弹窗就会变成 Plum 的配色和描边风格（详见 `antd.md`）。

## 只用 Tailwind 或纯 CSS

- **Tailwind v4**：在 `@import "tailwindcss"` 后面依次引入 `tokens.css` 和 `adapters/tailwind-v4.css`，即可直接用 `bg-primary`、`rounded-btn`、`shadow-pixel`、`mobile:p-3` 等工具类。
- **Tailwind v3**：在配置里挂上 `presets: [require("./tailwind.preset.cjs")]`。
- **纯 CSS**：只引入 `tokens.css`，直接用 `var(--pp-*)` 变量。
