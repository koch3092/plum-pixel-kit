# Toast（sonner）

一句短消息：白底、2px 墨线、12px 圆角、小硬投影，几秒后消失。

**安装** `npx shadcn add @plum/sonner`

**用法**：应用根部放一个 `<Toaster />`，然后 `toast("自习室链接已复制")`、`toast.success(…)`、`toast.error(…)`。

**规则**：一句话、句末不加感叹号；需要用户做决定的不要用 Toast（用 AlertDialog 或 PopupCard）。Plum 原型把 Toast 放在上方正中：`<Toaster position="top-center" />`。
