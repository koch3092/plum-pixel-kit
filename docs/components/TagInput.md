# TagInput（多标签胶囊输入框）

用于录入标签、话题、技能词、白名单邮箱或 IP 列表的组合输入框：输入后按 `Enter` 或逗号 `,` 生成带墨线的暖灰胶囊标签，按 `Backspace` 删除末尾标签。

**安装** `npx shadcn add @plum/tag-input` → `components/plum/tag-input.tsx`

**参数**
- `value` / `defaultValue` / `onValueChange(tags)`：字符串数组。
- `suggestions`：输入框下方展示的快捷推荐标签，点一下直接加入，已选标签自动从推荐列隐去。
- `maxTags`：最大标签数量上限，右侧实时显示 `已选/上限` 等宽计数，满额后自动收起光标。

**规则**
- 外框聚焦样式与 `Input` / `Textarea` 完全一致（细边变浓墨色 + 柔和外环）；输入已存在的重复标签时不会重复插入，而是短暂高亮既有胶囊提示用户。
