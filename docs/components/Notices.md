# FloatingNotice · PopupCard · ActionBar

**安装** `npx shadcn add @plum/notices`

**FloatingNotice**：浮在页面上的奶油色提醒条：一句话、一个主色 sm 按钮、一个 ✕。`docked` 时电脑在底部正中，手机在标题栏下面。✕ 只收起这条提醒，入口（LiveChip）还在；一页最多一条。

**PopupCard**：从顶部落下的限时邀请：头像、一句话、倒计时数字、两个按钮、底部黄色倒计时条。同时只有一张；超时等于拒绝；手机上贴顶、左右各留 8px。

**ActionBar**：手机上把这一页唯一的主操作钉在标签栏正上方，左边写已选内容。外壳上设 `withActionBar` 留出空间；没有标签栏时 `standalone`。见“手机外壳”预览。
