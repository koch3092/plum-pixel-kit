# FullscreenNotice

整屏只说一件事：中间一张大卡（24px 圆角、墨线、硬投影），上方宽字距的产品名。

**安装** `npx shadcn add @plum/notices`

**用在**：手机横过来了（`illustration="rotate"` 画一部会自己竖起来的手机）、在微信里打开（给出链接和“复制链接”按钮）、后台在手机上打开（请用电脑）。

**你要提供**：`wordmark`、`title`（要用户做什么）、正文（为什么、做完会怎样）、可选 `code`（等宽链接）和 `action`（一个满宽按钮）。
