# Field · Input · NativeSelect · Textarea

表单的一行：标签、控件、提示或错误。输入框是胶囊：纸色底、20% 墨色细边、电脑 40px 高（手机竖屏 48px）、16px 常规字；`NativeSelect`、`Select` 和它一模一样。多行的 `Textarea` 用 16px 卡片圆角（长高以后不会变成椭圆）。聚焦时细边变成墨色。

**安装** `npx shadcn add @plum/field @plum/input @plum/native-select @plum/textarea`

**规则**
- 永远有标签（`FieldLabel`）——占位字只是示例（2.4:1），不能代替标签。
- 下方三选一：`FieldError`（红字，阻止提交）、`FieldDescription`（12px 提示）。出错时边框变红、下方写怎么办，标签和已输入的文字保持墨色。
- 手机上自动变成 48px，字保持 16px（iOS 才不会自动放大）。后台筛选区可以用 `className="h-(--pp-control-sm)"`；如果手机上也要保持 32px，再加 `mobile:h-(--pp-control-sm)`。
- ID、验证码加 `font-mono`。
- Plum 原型用的是原生下拉框：选项少、不需要搜索时用 `NativeSelect`（手机上会弹系统选择器，最顺手）；需要分组、图标、长列表时用 `Select`。
