# Switch · Checkbox · RadioGroup

开关、多选、单选。都是 24px 高：Switch 开启用主色青，Checkbox / RadioGroup 选中用墨色。

**安装** `npx shadcn add @plum/switch @plum/checkbox @plum/radio-group @plum/label`

**规则**
- Switch：关闭是暖灰底槽 + 浅墨边，开启是主色青（`pp-primary`）底槽 + 2px 墨线 + 纸色圆钮，一眼分清开和关。用于立即生效的设置（允许好友旁听）；表单里提交后才生效的选项用 Checkbox。
- Checkbox：8px 圆角方块，选中墨色填充 + 纸色勾。
- RadioGroup：纸色圆盘里一个墨色圆点。
- 文字和控件放在同一个 `Label` 里，点文字也能切换。
