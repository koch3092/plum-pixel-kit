# Pagination

分页：32px 的圆形页码，当前页是纸色 + 墨线，上一页 / 下一页是 sm 按钮。

**安装** `npx shadcn add @plum/pagination`

**规则**
- 只在后台长列表里用；用户端的列表用“加载更多”或直接显示全部。
- 页码多时首尾各留 1 个，当前页左右各留 1 个，中间用 `PaginationEllipsis`。
- 上一页 / 下一页传 `text="上一页"`、`text="下一页"`。
