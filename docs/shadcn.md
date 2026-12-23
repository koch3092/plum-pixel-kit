# shadcn 版构建与维护说明

这篇是留给以后改组件库样式、或者跟进上游 shadcn 升级时看的；平时拿组件写业务页面不需要看这篇。

## 为什么不能只换 CSS 变量

shadcn 常见的“换主题”只是改一套颜色变量。如果只改颜色，按钮和卡片确实变青色、紫色了，但 **2px 粗描边、右下角实心硬阴影、胶囊圆角、按下压实 2px 的手感、电脑 40px / 手机 48px 的双档高度** 全都没有——这些都写在每个组件具体的 Tailwind class 里。

shadcn 官方自己的多套外观（nova、vega、maia 等）也是靠编译 class 实现的：上游源码里留了 `cn-button`、`cn-card` 这样的占位钩子，构建时按样式表把钩子替换成真实的 Tailwind class，再分别输出 Base UI 版和 Radix 版。Plum Pixel 直接复用了官方这套编译函数（`createStyleMap` / `transformStyle`）。

## 构建流程的四个输入

```
tokens.json ──► build/theme.ts ──► 主题预设 init.json（CSS 变量、mobile: 变体、字号类名）
shadcn 上游源码（Base UI + Radix）
   └─► codemods.ts（源码补丁）──► 套用 plum.css 编译 ──► registry.ts ──► registry/r/base-nova/*.json
                                                                       registry/r/radix-nova/*.json
```

1. **生成主题与预设**（`build/theme.ts`）：把 `tokens.json` 转成 `--pp-*` 变量、shadcn 语义色映射、字体与圆角、`shadow-pixel` 等工具类、`mobile:` 手机竖屏变体和 4 段关键帧动画，同时产出 `init.json`（给 `create --preset` 和 `apply` 整体写入用）和 `theme.json`。
2. **批量默认规则**（`build/compile.ts` 里的 `applyPrinciples`）：给没单独手调的浮层组件统一补上 2px 深紫描边、2px 硬阴影、12px 圆角和 40% 深紫遮罩。
3. **逐组件手调样式**（`adapters/shadcn/plum.css`）：手写了 186 个 `cn-*` 样式钩子，所有颜色和尺寸一律引用 `--pp-*` 或语义变量。
4. **源码级补丁**（`adapters/shadcn/codemods.ts`）：处理写死在上游 JSX 里、样式钩子改不到的几处细节：

| 组件 | 补丁改了什么 |
|---|---|
| `button` | 新增 `cream`（奶油黄）与 `ink`（深紫）变体；禁用态改为实色灰底灰字；带框变体按下压实 2px |
| `badge` | 新增 `ink`、`info`、`success`、`warning`、`accent`、`pink`、`count` 七种变体；统一 2px 实线焦点环 |
| `tabs` | 当前页签改为主色青实心填充；去掉上游默认的 3px 模糊焦点光晕 |
| `toggle` | 去掉盖住自定义悬停色和焦点环的上游硬编码 class |
| `tooltip` | 提示文字改为高对比浅紫色 |
| `sonner` | 顶部轻提示改为白底、2px 描边、12px 圆角与 2px 硬阴影 |
| `pagination` | 页码统一用 32px 的 `sm` 胶囊按钮 |
| `alert-dialog` | 二次确认框的“取消”默认设为无框 `ghost`，突出右侧唯一确认按钮 |

每条补丁在 Base UI 和 Radix 两边都必须精确命中一次，一旦上游改了对应行，构建会直接报错指出具体位置，不会静默失效。

## 写扩展组件和整页模板的一条铁律

`adapters/shadcn/components/plum/` 和 `recipes/` 下的文件在 Base UI 和 Radix 两边共用同一份源码，因此**只能调用两边 JSX 属性一致的组件**，不要在里面写 Radix 专属的 `asChild` 或 Base UI 专属的 `render` 属性。

## 跟进上游 shadcn 升级的步骤

1. 拉取新的上游代码：`git -C vendor/shadcn-ui fetch origin main && git -C vendor/shadcn-ui checkout origin/main`。
2. 跑 `npm run build` 和 `npm run check:tokens`；如果有补丁未命中，按报错行号更新 `codemods.ts` 或 `plum.css`。
3. 跑 `npm run site:build` 和 `npm run verify`，在真实新建的 Base UI / Radix 项目里跑通严格类型检查与打包。
