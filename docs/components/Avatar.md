# Avatar

shadcn 的头像，Plum 下是 12px 圆角方块 + 2px 墨线（像素头像在方块里才好看），尺寸 36 / 48 / 64。

**安装** `npx shadcn add @plum/avatar`

**规则**
- 照片和上传的头像用它；像素画头像、AI 精灵图、首字方块用组合组件 `PixelAvatar`。
- 图片按像素放大（`image-rendering: pixelated`），保持边缘清楚。
- 一排头像用 `AvatarGroup`。
