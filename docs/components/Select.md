# Select

自绘下拉框：触发器和输入框一样是胶囊；弹出的列表是一个浮起的层——2px 墨线 + 2px 硬投影 + 12px 圆角，和菜单、日期面板同一家。

**安装** `npx shadcn add @plum/select`

**规则**
- 选项 2–8 个且不需要图标时，优先 `NativeSelect`。
- 当前项后面有 ✓；悬停 / 键盘停留的项是 base-200 底。
- Base UI 版：`<Select items={…}>`；打开时默认让当前项对齐触发器，想要下拉在下方就给 `SelectContent alignItemWithTrigger={false}`。Radix 版：`<SelectContent position="popper">`。
