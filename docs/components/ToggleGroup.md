# ToggleGroup（分段控件）

连在一起的一排按钮，选一个值。Plum 的分段控件 = `variant="outline" spacing={0}`：未选段暖灰（`secondary`），选中段主色。

**安装** `npx shadcn add @plum/toggle-group`

**用在**：同一组数据换个视角——时间段（最近3天 / 7天 / 15天）、筛选状态（全部 / 待处理 / 已处理，带数量）。要换整块内容用 `Tabs`。

**规则**
- 面板标题旁用 `size="sm"`；筛选区用默认尺寸（32px）。
- 手机竖屏下加 `className="w-full"`，每一段会平分整行。
- Base UI 版的值是数组（`value={["15"]}`），Radix 版是 `type="single"` + 字符串——这是两个底座唯一需要你注意的写法差别。
