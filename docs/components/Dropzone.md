# Dropzone（文件拖拽上传框）

替代原生 `<input type="file">` 的拖拽与点选上传区，自带扩展名/MIME 类型校验、单文件体积上限与最多文件数校验，以及已选附件列表与移除操作。

**安装** `npx shadcn add @plum/dropzone` → `components/plum/dropzone.tsx`

**参数**
- `files` / `defaultFiles` / `onFilesChange(items)`：已选文件列表（每项包含 `id`、`name`、`size`、`type` 与原生 `raw?: File`）。
- `accept` / `acceptLabel`：标准 `accept` 过滤串（如 `".csv,.json,image/*"`）与人类可读格式说明。
- `maxSizeMB` / `maxFiles` / `multiple`：体积与数量限制，超限时在框下以 `pp-error-text` 直接给出具体原因。

**规则**
- 默认采用 `2px` 虚线淡墨边，拖入文件悬停（drag-over）时切换为实墨线、`pp-primary-soft` 浅青底与 `2px` 小硬投影，给足“松手即可落入”的物理反馈。
