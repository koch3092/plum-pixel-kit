# shadcn 版是怎么做出来的

写给以后要改 Plum Pixel、或者 shadcn 升级后要重新构建的人。日常用不需要读。

## 为什么是“风格”而不是“主题”

shadcn 的主题只是一组颜色变量。只换主题，颜色和字体对了，但墨线、硬投影、胶囊形状、电脑 40px / 手机 48px 的控件全都没有——看起来是“紫色的 shadcn”，不是 Plum Pixel。形状住在每个组件的 class 里，所以要换的是 **风格**。

shadcn 自己的 8 套风格（nova、vega、maia…）就是这么做的：每个组件里有 `cn-button`、`cn-button-variant-default` 这样的 **钩子 class**，一份风格 CSS 写明每个钩子对应哪些 Tailwind class，构建时把钩子替换成真正的 class，再分别发给 Base UI 版和 Radix 版。Plum Pixel 用的是同一套机制、同一份编译函数（shadcn 仓库里的 `createStyleMap` / `transformStyle`）。

## 四个输入，一条流水线

```
tokens.json ──► theme.ts ──► 主题（index.css 里的变量、mobile: 变体、工具类）
shadcn 原件（Base UI 版、Radix 版）
   └─► codemods.ts（改过的原件）──► 用 Plum 风格编译 ──► registry.ts ──► r/base-nova/*.json
                                                                        r/radix-nova/*.json
style: nova 的规则 → 原则（自动）→ plum.css（手写，186 个钩子）
```

1. **主题**（build/theme.ts）：全部 `--pp-*`；shadcn 的 `--primary`、`--background`… 指向它们；Plum 的字体和圆角；`shadow-pixel`、`border-ink`、`bg-cream` 等工具类；字号工具类 `pp-stat`、`pp-body-sm`…；`mobile:` 变体；四个动效（pop-in、NotePin 脉动、精灵图待机、“请把手机竖过来”）。同一份内容输出两次：`init`（`registry:base` 预设，给 `create --preset` 和 `apply` 用）和 `theme`（`registry:theme`，只补缺的值）。
2. **原则**（build/compile.ts 里的 `applyPrinciples`）：没有手写的组件也按 Plum 的规矩改一遍——浮起的层（菜单、悬浮卡、组合框）加 2px 墨线和 2px 硬投影、圆角 12px；遮罩去掉模糊、换成 40% 墨色；菜单行加高、圆角 8px。
3. **手写风格**（adapters/shadcn/plum.css）：186 个钩子逐个写成 Plum 的样子。值只来自 `--pp-*` 或 shadcn 的语义色。
4. **改过的原件**（adapters/shadcn/codemods.ts）：样式钩子够不着的地方——class 写死在组件里、排在钩子后面，钩子改不动：

| 文件 | 改了什么 |
|---|---|
| button | 加 `cream` 和 `ink` 变体；禁用改成灰底灰字（原版是半透明） |
| badge | 加 `ink` 和 info / success / warning / accent / pink / count 七种；做成链接时的焦点环换成 Plum 的 2px 实线 |
| tabs | 选中页签主色填充；未选 50% 墨色；焦点环换成 Plum 的 2px 实线（原版是 1px 轮廓 + 3px 光晕） |
| toggle | 去掉原件自带的 `hover:bg-muted` 和 3px 光晕：它们排在钩子后面，会盖掉 Plum 的悬停色和焦点环 |
| tooltip | 字色改成浅紫 |
| sonner | 白纸、墨线、12px 圆角、小硬投影 |
| pagination | 页码用 32px 按钮 |
| alert-dialog | “取消”是 ghost |

每条修改在两个底座里都必须正好匹配一次，否则构建直接报错——shadcn 改了哪一行，你马上知道该更新哪条。

## 为什么用预设，而不是 `add @plum/theme`

`shadcn add` 只往 `index.css` 里补缺的变量，从不改已有的。`shadcn create` 已经写好了 `--font-sans: Geist` 和 `--radius-sm: calc(...)` 这些值，所以 `add @plum/theme` 之后字体和圆角还是 shadcn 的。预设（`registry:base`）是 `create` 和 `apply` 用来**整体写入**主题的入口，所以 Plum 从这里装。

预设里的颜色写在 `css` 里，`--color-*` 映射写在 `cssVars.theme` 里：如果把 `var(--pp-*)` 写进 `cssVars.light`，CLI 会生成 `--background: var(--background)` 这种指向自己的条目，同时漏掉 `--color-background`，`bg-background` 就失效了。

## 只有浅色

shadcn 的模板会跟随系统打开 `.dark`。Plum 目前没有深色设计，所以：主题把 `.dark` 下的变量指向和浅色一样的值；编译时去掉组件里所有 `dark:` 开头的 class。深色模式的电脑看到的和浅色完全一样（截图逐像素一致）。

## 组合组件的一条规矩

组合组件（components/plum）和配方只能用 **两个底座写法一样** 的组件（Button、Badge、Card、Item、Progress、Sidebar 的菜单按钮……），不能用需要 `asChild` / `render` 组合触发器的（Popover、DropdownMenu、Tooltip 的 Trigger）。这样同一份文件在 Base UI 和 Radix 项目里都能直接用。需要浮层的组合组件（NotePin、SwipeSheet）自己定位。

## 验证过什么

- 同一页面在 Base UI 版和 Radix 版下的截图逐项一致；只差在行为上（Radix 的下拉框打开时会高亮当前项）。
- `npm run verify`：用真实的 shadcn CLI（4.21）走一遍 getting-started 的步骤——`create --preset` 新建 Base UI 和 Radix 项目、装 `@plum/starter` 和两个外壳、检查 `index.css`、用模板自己的严格 TypeScript 配置（`noUnusedLocals` 等）类型检查并构建。两个底座的电脑、手机、后台截图逐像素一致，深色模式和浅色一致。
- 已有项目：在 vega 预设的 Radix 项目上 `apply --only theme,font` + `add @plum/starter --overwrite`，结果和新建的项目逐像素一致。
- React 18：Radix 版用 `asChild` 打开的菜单和浮层会飞到屏幕外；Base UI 版位置正确，但开发模式下 React 警告 ref 丢失。所以要求 React 19。
- 只换主题、不换风格的对照截图：颜色对了，形状和签名都没有——这就是需要风格层的原因。

## shadcn 升级以后

1. 更新仓库里的 shadcn 源码：`git -C vendor/shadcn-ui fetch origin main && git -C vendor/shadcn-ui checkout origin/main`（`npm run setup` 第一次拉取时固定在验证过的版本）。
2. `npm run build`。改过的原件对不上时会报出是哪个文件哪一条。
3. `npm run verify`：在本机用真实的 shadcn CLI 新建 Base UI 和 Radix 项目、装上 Plum、类型检查并构建。
4. 推到 GitHub，在项目里 `npx shadcn add @plum/<名字> --diff` 看变化，再 `--overwrite`。

## 已知的小差别

- 日期面板“今天”被选中时是方的（shadcn 原版行为）。
- `variant="line"` 的页签保留 shadcn 原样。
- 打开对话框时第一个按钮会拿到焦点，键盘用户会看到焦点环（这是对的）。
