# OptionCard · OptionGroup

一组选项里的一张卡：未选是淡边；选中是墨线 + 浅青底 + 小硬投影。

**安装** `npx shadcn add @plum/option-card`

**用在**：选模式、选陪伴角色、选方案——选项需要一句说明或一张图时（只有几个字时用 ToggleGroup）。放进 `OptionGroup`：带组标签，电脑 4 列（可改），手机固定 2 列。

**你要提供**：`title`、`description`、可选 `extra`（标题行右端的小图标）、`media`（左侧头像，卡片变横排）、`selected`、`onSelect`；不可选时 `disabled` 并用 `corner` 说明原因（“规则待定”）。

**规则**：不可选的项照样显示（60%），让人知道它存在；键盘 Enter / 空格可选。是表单的一部分时改用 Field + RadioGroup 的选项卡。
