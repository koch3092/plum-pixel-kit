# Ant Design 6 适配器

如果你的老项目或后台用的是 Ant Design 6，不想推倒重装 shadcn，可以用这两个文件把 antd 自带组件改成 Plum Pixel 的配色、描边和硬阴影：`adapters/antd/plum-antd.tsx`（ConfigProvider 主题配置）和 `adapters/antd/plum-antd.css`（少量补充样式）。

## 怎么接

```tsx
import "./plum-pixel/tokens.css"      // --pp-* 基础变量
import "./plum-pixel/plum-antd.css"
import { PlumAntd } from "./plum-pixel/plum-antd"

<ConfigProvider locale={zhCN}>
  <PlumAntd>
    <App />
  </PlumAntd>
</ConfigProvider>
```

支持 Ant Design 6（React 18 或 19 均可）。

## 里面做了什么

- **主题变量映射**（`ConfigProvider theme`）：统一替换主色、字号、控件高度（电脑 40px / 手机竖屏 48px，小号 32px，大号 64px）、胶囊圆角和表头底色等组件 token。
- **描边与硬阴影**（利用 antd 6 的 `styles` / `classNames` 接口）：给卡片、弹窗、提示框加上 2px 深紫描边和 4px 硬阴影；给带框按钮、下拉浮层、日期选择面板加上 2px 描边和 2px 硬阴影；表头改成 12px 粗体。
- **两处补充 CSS**：修正下拉菜单外框，以及在手机竖屏下让 Modal 自动贴底弹出。
- **一个运行时注意点**：antd 需要拿到具体的十六进制颜色来算 hover / active 色阶，所以 `<PlumAntd>` 会在挂载时读取一次 `--pp-*` 变量值，并根据当前屏幕定好 40px / 48px 默认控件高度；如果在运行时动态改了主题或旋转了屏幕，重新挂载一次 `<PlumAntd>` 即可刷新。

## 还没有完全对齐的地方

- antd 的 `Tabs` 仍是下划线样式；需要胶囊切换条时建议直接用 antd 的 `Segmented`。
- `Slider` 已选轨道比 shadcn 版细一些。
- `Tag` 默认走 antd 自带预设色；需要 Plum 徽章色时可传 `style={{ background: "var(--pp-info)" }}`。
- 按钮已关掉 antd 默认的水波纹，但没有做按下往右下位移 2px 的压实动作。
- Plum 的扩展组件（`Panel`、`OptionCard`、`NumberStepper`）和整页模板是基于 shadcn 写的，不能直接在纯 antd 项目里混用。
