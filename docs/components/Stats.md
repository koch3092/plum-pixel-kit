# StatTile · StatCard

**安装** `npx shadcn add @plum/stat`

**StatTile**：卡片里的扁平数字块（base-200、居中、30px 900 字重），三个一排放进 `StatTiles`。手机上写法要更短时给 `mobileValue`（“12 小时 40 分” → “12h40m”）。

**StatCard**：后台 KPI 卡（基于 Card，小硬投影）：标签（可带“演示”徽章）、30px 数字、一行上下文。

**规则**：比率精确到 0.1%；没有数据写“—”；数字和单位之间留空格（“8.6 秒”）。
