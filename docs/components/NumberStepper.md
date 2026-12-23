# NumberStepper（数字步进器）

精确调节整数数值的胶囊步进器（`−` / 数值 / `+`），用于时长分钟数、席位数量、重试次数或分页条数，替代原生 `<input type="number">` 简陋的上下微调小箭头。

**安装** `npx shadcn add @plum/number-stepper` → `components/plum/number-stepper.tsx`

**参数**
- `value` / `defaultValue` / `onValueChange(next)`：受控或非受控数值。
- `min` / `max` / `step`：上下界与单步增减量，到达边界时对应按钮自动置灰禁用。
- `suffix`：跟在数字右侧的单位文字（如 `"分钟"`、`"席"`）。
- `size`：`"md"`（默认，电脑 40px / 手机竖屏 48px，与 `Input` 同高）或 `"sm"`（固定 32px，适合列表行内）。

**规则**
- 采用 `2px` 墨线 + `2px` 小硬投影，数字开启 `tabular-nums` 等宽对齐，增减时左右按钮不抖动；支持键盘上下方向键调节与直接手输失焦夹紧。
