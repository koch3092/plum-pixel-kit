# 小标记：LevelBadge · StatusDot · Stars · ColorSquares · LiveChip · Highlight · CellStack

**安装** `npx shadcn add @plum/marks @plum/notices`

- **LevelBadge**：九级等级，两级一种颜色（ghost → info → success → warning），最高一级粉色；带墨线、粗体。等级名永远写出来。三档：`sm` 16px 放在名字下面（顶栏 UserChip），`md` 20px 放在列表行名字旁边（和 Badge 同高），`lg` 24px 放在资料卡。
- **StatusDot**：在线 / 自习室中 / 专注中 / 离线，10px 圆点 + 文字（颜色不能单独表达含义）。
- **Stars**：★★★☆☆，黄色 + base-300。
- **ColorSquares**：分类“像素”：10px 墨线小方块，永远写出名字（或放在 title 里）。
- **LiveChip**（在 notices 里）：顶栏里的奶油色胶囊 + 脉动绿点：“剩 12:34”。最后 10 秒 `urgent` 变红字。和 FloatingNotice 配合：提醒条可以关，胶囊不能关。
- **Highlight**：搜索命中的字标琥珀色。**CellStack**：两行单元格。
