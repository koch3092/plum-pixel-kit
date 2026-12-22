# Button

shadcn 的 Button，换上 Plum 的样子：胶囊、带框按钮统一 2px 墨线 + 2px 小硬投影（按下向右下压实 2px）、尺寸 24 / 32 / 40 / 64（默认档在手机竖屏上是 48）。

**安装** `npx shadcn add @plum/button`

| variant | 用在 | 例子 |
|---|---|---|
| `default`（主色） | 这一页存在的理由，每屏一个 | 开始专注、确认创建、查询 |
| `secondary`（暖灰） | 行内与面板里的次要操作，不抢主按钮重心 | 查看、好友、试听提示音 |
| `ink`（深紫，Plum 加的） | 需要深色高反差强调的工具或独立入口 | 深色工具按钮 |
| `cream`（Plum 加的） | 指向“正在进行的事” | 回到专注 |
| `outline` | 纸色底 + 墨线，次要但要显眼 | 邀请好友、清空筛选 |
| `ghost` | 取消、关闭、并列的弱操作；危险的加 `className="text-(--pp-error-text)"` | 取消、拒绝、删除 |
| `destructive` | 确认框里的破坏性动作 | 清除 |
| `link` | 行内文字链接 | 了解更多 |

**规则**
- 尺寸：页面主按钮 `default`（电脑 40px、手机 48px）；列表行和卡片里 `sm`（32px）；手机顶栏 `xs`（24px）；英雄按钮 `lg`（64px）。图标按钮用 `icon` / `icon-sm` / `icon-xs`，是圆的，记得给 `aria-label`。为什么分电脑和手机，见 README 的尺寸表。
- 左右留白是高度的一半（12 / 16 / 20（手机 24）/ 32），两个字的按钮也不会挤进两头的半圆里。
- 硬投影与键程：带 2px 墨线的按钮（`default` / `secondary` / `ink` / `cream` / `outline` / `destructive`）默认带 2px 小硬投影（`shadow-pixel-sm`），按下时向右下位移 2px 压平投影；整页唯一的英雄按钮可加 `className="shadow-pixel"` 升级为 4px 硬投影。无边框的 `ghost` 没有投影，按下缩到 0.95。
- 键盘焦点是 2px 实线外扩 2px。禁用是灰底灰字、去掉墨线和投影（不是半透明）。
- 后台密集表格里想做成无框扁平按钮：用 `variant="ghost"`（或加 `className="border-transparent shadow-none"`）。
- 不要把主色当文字链接色（在纸色上只有 1.9:1）。
