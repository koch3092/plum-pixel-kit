# Badge

一两个字的胶囊，或一个数字。20px 高、14px 字。

**安装** `npx shadcn add @plum/badge`

| variant | 用在 |
|---|---|
| `default`（主色） | 当前、进行中 |
| `secondary`（暖灰） | 中性的类别、多选标签 |
| `ink`（深色） | 深紫反差标签 |
| `outline` | 休息中、标签 |
| `ghost` | 安静的属性（均衡、离线） |
| `destructive` | 封禁、超时 |
| `info` / `success` / `warning` | 权限范围（全量）、可做的事（可导出）、待定 |
| `accent` | 演示数据 |
| `pink` | 角色名、最高等级 |
| `count` | 未读数（红底深红字 6.0:1，只放数字，按钮的 aria-label 里说清楚）。原来的红底白字只有 2.8:1 |

`ink` 和后六种是 Plum 加进 shadcn Badge 的（改过的原件）。等级用组合组件 `LevelBadge`。
