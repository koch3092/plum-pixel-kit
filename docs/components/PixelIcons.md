# PixelIcon · LineIcon · PixelArt · PixelAvatar

**安装** `npx shadcn add @plum/pixel-icon @plum/pixel-avatar`

- **PixelIcon**：**60 个** 8×8 单色像素图标（用户端专用，自带 `PixelIconName` TypeScript 自动补全），按 8 的整数倍显示（`16` 是标准尺寸，大入口用 `24` / `32`）。
  - **导航与方向**：`home` · `dashboard` · `compass` · `search` · `menu` · `grid` · `arrow-left` · `arrow-right` · `arrow-up` · `arrow-down` · `external` · `login` · `logout` · `person` · `friends` · `gear`
  - **常用操作**：`plus` · `minus` · `check` · `close` · `edit` · `trash` · `copy` · `share` · `download` · `upload` · `filter` · `refresh` · `replay`
  - **状态与游戏化**：`target` · `puzzle` · `bell` · `heart` · `star` · `trophy` · `flame` · `bolt` · `sparkles` · `info` · `warning` · `flag`
  - **时间、文件与数据**：`book` · `clock` · `calendar` · `folder` · `file` · `tag` · `bookmark` · `image` · `list` · `chart` · `code`
  - **通讯、媒体与安全**：`chat` · `mail` · `send` · `play` · `pause` · `volume` · `lock` · `eye`
- **LineIcon**：17 个 24×24 线条图标（后台）。`lucide-react` 图标和它风格一致，后台可直接混用。
- **PixelArt**：16×16 像素画，按同行连续像素合并为 `<rect>`，任何放大尺寸都锐利无缝。
- **PixelAvatar**：像素头像放在 2px 墨线圆角方块里——`art`（8 款真人像素头像，暖色底）、`sprite`（AI 精灵图，薄荷底，播放 4 帧待机动画）、`name`（首字方块，后台）；`ring` 标出“这是你”。多个叠放用 `AvatarStack`。
- 图标和头像的数据都在 `pixel-data.ts`，按 `#` / `.` 点阵即可自由扩展。
- `sprite` 用的像素恐龙是第三方素材（Arks 的 Dino Characters）：图片和 `assets/Characters/CREDITS.md` 一起拷进项目，在产品的“关于 / 致谢”里署名。
