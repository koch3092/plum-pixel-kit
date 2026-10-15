# AlertDialog（确认框）

必须回答的确认：标题问一句，说明写后果，按钮写具体动词。样子和 Dialog 一样，左对齐，手机上同样贴底。

**安装** `npx shadcn add @plum/alert-dialog`

**规则**
- 标题是问句（“清除演示数据？”），说明写后果（“清除后回到初始的演示数据，当前身份不变。”）。
- 动作按钮写具体动词（清除、删除好友），破坏性的用 `variant="destructive"`；取消是 ghost（Plum 改过的原件，shadcn 原版是 outline）。
- `AlertDialogMedia` 放一个图标：方块、墨线、小硬投影。
