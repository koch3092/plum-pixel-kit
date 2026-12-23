# AuthBlock（认证页配方）

开箱即用的登录与注册整页模块：电脑上默认左栏奶油色品牌亮点卡 + 右栏认证面板；手机竖屏自动收起左栏，切换为 48px 触控输入框与主操作按钮。

**安装** `npx shadcn add @plum/auth-card` → `components/recipes/auth-card.tsx`

**你要提供**
- `brand`：`{ mark, name, tagline }`（默认行星像素画标识与标题）。
- `defaultMode` / `allowRegister`：初始处于 `"login"` 或 `"register"`，不需要自助注册的内部后台传 `allowRegister={false}`。
- `withShowcase`：默认 `true`（双栏品牌页）；居中单卡片登录页传 `false`。
- `onSubmit(payload)`：返回 `{ mode, account, password, nickname?, remember }`，直接对接你的后端 `/api/auth/login` 或 `/api/auth/register`。
- `error` / `loading`：把后端返回的错误文案传给 `error`，自动渲染红色墨线 `Alert`。
- `oauthProviders` / `onOAuthClick(key)`：GitHub、SSO 或第三方单点登录入口。

**规则**
- 全页只有一个主色填充按钮（“进入工作台”或“完成注册并登录”）；第三方登录按钮一律用暖灰 `secondary`，不抢主操作视线。
- 密码框右侧配 `eye` / `lock` 像素图标按钮控制明文显隐，避免浏览器自带小眼睛在深浅主题下样式不一。
