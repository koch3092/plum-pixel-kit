# Switch · Checkbox · RadioGroup

开关、多选、单选。都是 24px 高，选中用墨色。

**安装** `npx shadcn add @plum/switch @plum/checkbox @plum/radio-group @plum/label`

**规则**
- Switch：纸色底，关是灰色圆钮，开是墨色圆钮（和 Plum 原型一样）。用于立即生效的设置（允许好友旁听）；表单里提交后才生效的选项用 Checkbox。
- Checkbox：8px 圆角方块，选中墨色填充 + 纸色勾。
- RadioGroup：纸色圆盘里一个墨色圆点。
- 文字和控件放在同一个 `Label` 里，点文字也能切换。
