# Dialog

对话框：电脑上居中（纸色、2px 墨线、16px 圆角、4px 硬投影、遮罩 40% 墨色不模糊），手机竖屏上自动变成贴底的弹层。

**安装** `npx shadcn add @plum/dialog`

**规则**
- 按钮在 `DialogFooter` 里右对齐：取消（ghost）在前、动作在后。手机上按钮固定在弹层底部并平分宽度。
- 宽度默认 `sm:max-w-lg`；后台详情可以 `className="sm:max-w-3xl"`。
- 弹窗里不要再开同级弹窗；破坏性操作的二次确认用 `AlertDialog`。
- 手机弹层最高 90% 屏高，内容长时只滚内容。
