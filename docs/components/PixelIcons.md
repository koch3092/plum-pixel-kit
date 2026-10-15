# PixelIcon · LineIcon · PixelArt · PixelAvatar

**安装** `npx shadcn add @plum/pixel-icon @plum/pixel-avatar`

- **PixelIcon**：8×8 像素图标（用户端），按 8 的整数倍显示（16 是标准）。
- **LineIcon**：24×24 线条图标（后台）。lucide 图标和它风格一致，直接混用。
- **PixelArt**：16×16 像素画，按颜色连续段画成矩形，任何尺寸都清楚。
- **PixelAvatar**：像素头像放在墨线方块里——`art`（真人，暖色底）、`sprite`（AI 精灵图，薄荷底，播放待机动画）、`name`（首字方块，后台）；`ring` 标出“这是你”。多个并排用 `AvatarStack`。
- 图标和头像的数据在 `pixel-data.ts`，可以直接加自己的。
- `sprite` 用的像素恐龙是第三方素材（Arks 的 Dino Characters）：图片和 `assets/Characters/CREDITS.md` 一起拷进项目，在产品的“关于 / 致谢”里署名。
