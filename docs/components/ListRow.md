# ListRow · List

列表里的一行人或物：头像、名字和 ID、状态与等级、右侧操作。基于 shadcn 的 `Item`，行与行之间是 base-200 细线（放进 `List`）。

**安装** `npx shadcn add @plum/list-row`

**你要提供**：`media`（PixelAvatar 44–48）、`title`、`sub`（等宽的“个人ID …”）、`meta`（StatusDot、LevelBadge、时间）、`actions`（sm 按钮：查看 / ghost 红字删除）。

**规则**：主操作在最右；破坏性操作要二次确认（AlertDialog）。手机上间距收紧，meta 可以换行。
