# 选项卡（Field + RadioGroup）

表单里“带一句说明的单选”：一张张卡片，选中的那张墨线 + 浅青底 + 小硬投影。和组合组件 `OptionCard` 是同一个样子，区别是这个是真正的表单控件（可提交、键盘方向键切换）。

**安装** `npx shadcn add @plum/field @plum/radio-group`

**写法**：`RadioGroup` 里放 `FieldLabel` → `Field orientation="horizontal"` → `FieldContent`（`FieldTitle` + `FieldDescription`）+ `RadioGroupItem`。

**什么时候用 OptionCard**：选项要带头像、角标（“规则待定”）、不可选的说明，或者不是表单（点了立即生效）时。
