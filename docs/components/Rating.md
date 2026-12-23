# Rating（可交互像素评分器）

用于打分评价、难度选择或喜爱度标记的可交互像素评分组件（只读静态展示仍可用轻量的 `Marks` `Stars`）。

**安装** `npx shadcn add @plum/rating` → `components/plum/rating.tsx`

**参数**
- `value` / `defaultValue` / `onValueChange(next)`：当前分数（`0..max`）。
- `icon`：内置三种 `8×8` 像素符号——`"star"`（琥珀黄星级，默认）、`"heart"`（玫瑰粉心形）、`"flame"`（橙黄热度/难度）。
- `size`：保持 8 的整数倍以维持像素锐利——`16`、`24`（默认）或 `32`。
- `labels`：每一档对应的短词说明（如 `["较难", "偏难", "适中", "顺手", "非常顺手"]`），悬停预览与选中时实时显示在右侧。
- `allowClear`（再次点击当前分数清零，默认 `true`）、`readOnly`、`disabled`。

**规则**
- 完整支持键盘 `role="radiogroup"` 左右方向键切换与鼠标悬停预览，未点亮档位统一使用 `pp-base-300` 暖灰。
