# Ant Design 6 适配器

让 antd 6 自己的组件长成 Plum Pixel 的样子。两个文件：`adapters/antd/plum-antd.tsx`（主题配置）和 `adapters/antd/plum-antd.css`（两处 antd 的接口够不着的地方）。

## 用法

```tsx
import "./plum-pixel/tokens.css"      // --pp-* 设计值
import "./plum-pixel/plum-antd.css"
import { PlumAntd } from "./plum-pixel/plum-antd"

<ConfigProvider locale={zhCN}>
  <PlumAntd>
    <App />
  </PlumAntd>
</ConfigProvider>
```

需要 antd 6（React 18 或 19 都行）。

## 它怎么做

- **令牌**（`ConfigProvider theme`）：颜色、字体、控件高度（电脑 40、手机竖屏 48 / 32 / 64）、按钮左右留白（高度的一半）、圆角（控件是胶囊）、各组件的细节令牌（表头底色、页签颜色、开关尺寸……）。
- **语义样式**（antd 6 的 `styles` / `classNames`）：卡片、弹窗、提示条加 2px 墨线和 4px 硬投影；下拉框、日期面板的浮层加墨线和 2px 硬投影；填色按钮加墨线；表头 12px 粗体大写。
- **两处 CSS**：下拉菜单的外框；手机竖屏下把弹窗变成底部弹层。
- **一处限制**：antd 要用 JS 从主色、成功色这些“种子色”算出悬停、按下时的深浅，所以种子色必须是具体色值。适配器在启动时读一次 `--pp-*` 的值；运行中切换主题后要重新挂载 `<PlumAntd>`。控件高度也是启动时按屏幕方向定的（竖着的手机 48px，其余 40px），横竖屏切换后同样要重新挂载。其余的边框、阴影、字体一直是活的 CSS 变量。

## 对照

| 标准 | 结果 |
|---|---|
| 同样的内容放在一起比（按钮、输入框、下拉框、日期、表格、页签、弹窗、卡片） | 通过 |
| 签名在（浮起的层有墨线和硬投影），输入框和表格的线没有变粗 | 通过 |
| 只引用 `--pp-*`、几百行以内 | 通过：259 行。约 25 个写死的数字是字号和控件尺寸，Plum 自己的 CSS 里也是写死的 |
| 弹出层（下拉框、菜单、日期面板）是一家人 | 通过，和 shadcn 版同一个样子 |

## 已知差距

- antd 的 `Tabs` 还是下划线样式。Plum 的胶囊页签请用 `Segmented`。
- `Switch` 打开时是墨色底 + 纸色圆钮（Plum 是纸色底 + 墨色圆钮）。
- `Slider` 已选段是细的（Plum 是粗的主色条）。
- `Tag` 的颜色来自 antd 自己的色板；要 Plum 的徽章色，在用的地方写 `style={{ background: "var(--pp-info)" }}`。
- 没有按下缩到 0.95 的动效；点击水波纹已经关掉。
- Plum 的组合组件（Panel、OptionCard、AppShell……）是 shadcn 版的，antd 项目里没有对应。
