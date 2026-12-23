# Plum Pixel

**基于 `shadcn/ui` 的轻像素风 React 组件库。**

保留了现代界面的清爽好读，又比千篇一律的黑白极简风多一点温度和辨识度。内置 **80+ 个常用组件**与 **6 套现成的前后台页面**，一条命令把源码装进你的项目，免费开源，随拿随改。

![电脑和手机竖屏上的同一个页面](docs/images/hero.png)

## 特点

- **有辨识度，但不耽误做正经业务**：用暖纸色调、清晰描边和像素小图标做点缀，没有满屏难读的像素字体，搭效率工具、打卡应用或内部运营后台都顺手。
- **常用件和整页模板一步配齐**：除了按钮、表单、表格、弹窗，还直接带了登录注册页、个人设置页、后台成员审核页、异常状态页、轻量图表和 60 个像素图标。
- **电脑和手机共用一套页面**：桌面端紧凑利落，到了手机竖屏自动放大触控区域，并把侧边栏切换成底部标签栏或抽屉菜单。
- **源码归你，没有黑盒依赖**：沿用 `shadcn` 官方命令行分发，装完就是你项目 `src/components` 下的 `.tsx` 代码；同时支持 **Base UI** 和 **Radix**（老项目另附 [Ant Design 6 适配器](docs/antd.md)）。
- **对 AI 编程助手友好**：随库生成单文件索引 [`llms.txt`](llms.txt)，丢给 Cursor 或 Claude Code 就能直接写出风格一致的业务页面。

## 快速开始

新建一个 React 项目并装入全套常用组件（需要 React 19 + Tailwind CSS v4）：

```bash
npx shadcn@latest create -n my-app -t vite -b base \
  --preset https://raw.githubusercontent.com/koch3092/plum-pixel-kit/main/registry/r/base-nova/init.json
cd my-app
npx shadcn add @plum/starter --overwrite
```

- **偏好 Radix**：把第一条命令里的 `-b base` 换成 `-b radix`，地址里的 `base-nova` 换成 `radix-nova`。
- **安装现成整页模板**：
  ```bash
  npx shadcn add @plum/app-shell @plum/admin-shell @plum/auth-card @plum/settings-page @plum/admin-crud-page @plum/status-page
  ```
- **接入已有老项目 / Ant Design 6 / 纯 CSS**：完整步骤见 [接入指南 (docs/getting-started.md)](docs/getting-started.md)。

## 里面有什么

![一部分组件预览](docs/images/components.png)

| 类别 | 包含内容 | 安装位置 |
|---|---|---|
| **基础组件 (57 个)** | 按钮、输入框、选择器、表格、弹窗、抽屉、菜单、页签、分页等全套改好外观的 `shadcn` 组件 | `src/components/ui/` |
| **扩展组件 (20 个)** | 内容面板 `Panel`、多列选项卡 `OptionCard`、数字步进器 `NumberStepper`、点选评分 `Rating`、多标签输入 `TagInput`、拖拽上传 `Dropzone`、轻量图表、60 个像素图标与像素头像等 | `src/components/plum/` |
| **整页模板 (6 套)** | 前台双端框架 `AppShell`、后台框架 `AdminShell`、登录注册 `AuthBlock`、个人设置 `SettingsBlock`、后台成员审核管理 `AdminCrudBlock`、404 与状态页 `StatusBlock` | `src/components/recipes/` |

详细的配色、尺寸规范与组件速查表见 [设计说明 (docs/README.md)](docs/README.md) 和 [双端布局约定 (docs/layout.md)](docs/layout.md)。

## 本地预览与二次开发

仓库内置了完整的交互文档站（`site/`），支持在浏览器里试用所有组件并对比电脑端 / 手机端效果：

```bash
npm install
npm run site:dev     # 启动本地文档与组件预览站
```

如果你要修改配色数值（`tokens/tokens.json`）或调整组件样式（`adapters/shadcn/`），改完后重新编译即可：

```bash
npm run setup        # 首次执行：拉取上游 shadcn 源码到 vendor/
npm run build        # 编译生成双版本组件、registry/ 静态源与 llms.txt
npm run check:tokens # 运行样式与图标静态检查
npm run verify       # 用真实 shadcn CLI 新建测试工程验证类型检查与打包
```

构建管线与样式编译的实现细节见 [构建维护说明 (docs/shadcn.md)](docs/shadcn.md)。

## 开源协议与致谢

- 代码基于 [MIT 协议](LICENSE) 开源；基础组件源自 [shadcn/ui](https://github.com/shadcn-ui/ui)（MIT）。
- `assets/Characters/` 中的 4 款动态像素恐龙角色来自 Arks 的 [Dino Characters](https://arks.itch.io/dino-characters)，可免费商用，在产品中使用时请按 [CREDITS.md](assets/Characters/CREDITS.md) 保留作者署名（`@ArksDigital`）。
