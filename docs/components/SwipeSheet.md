# SwipeSheet

手机上的全屏选择：中间一张大卡、两边露出邻居的边，左右滑看，点一下就选上，下面的圆点表示位置。

**安装** `npx shadcn add @plum/swipe-sheet`

**你要提供**：`title`、`hint`、`items`（id、media——124px 头像、title、sub、body、disabled + disabledTag）、`value`、`onPick`、`onClose`。

**规则**：打开时停在当前选择上；选中卡墨线 + 浅青底 + 硬投影，右上角“已选”；不可选的卡照样显示并说明原因。渲染在应用根部（它是 fixed 全屏）。
