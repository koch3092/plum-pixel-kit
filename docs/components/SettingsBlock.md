# SettingsBlock（设置页配方）

标准三页签用户设置页模板，可直接放进 `AppShell` 内容区：包含 `16×16` 像素头像选择器、基本资料表单、节奏选项卡与声音/邮件开关、安全凭证键值表 `FactSheet` 以及二次确认危险操作区。

**安装** `npx shadcn add @plum/settings-page` → `components/recipes/settings-page.tsx`

**你要提供**
- `initialValues`：覆盖初始昵称、唯一标识 `handle`、个人简介、头像 ID（8 款内置像素头像之一）和通知布尔开关。
- `email` / `roleLabel` / `level`：顶部身份横幅展示的主邮箱、角色徽章与等级数字。
- `onSave(next)`：点击“保存更改”或提交资料表单时触发，拿到完整 `SettingsData` 对象。
- `onDangerReset()`：用户在危险操作区点完二次确认“确认执行清空”后触发。

**规则**
- 像素头像按整数倍放大渲染，选中态遵循 `OptionCard` 规则：`2px` 墨线 + `pp-primary-soft` 浅青底 + `2px` 小硬投影。
- 危险操作（清空缓存、注销账号）不直接执行，点击后原地切换为“取消 + 确认执行”双按钮或唤起 `AlertDialog`。
