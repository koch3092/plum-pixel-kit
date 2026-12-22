import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Panel } from "@/components/plum/panel"
import { GUIDE_DOCS, PLUM_CONFIG } from "@/generated/catalog-data"
import { CodeBlock } from "../CodeBox"
import { DocMarkdown } from "../DocMarkdown"
import { dlxPrefix, useSettings } from "../settings"

export function GettingStartedPage() {
  const { pm, base } = useSettings()
  const styleDir = base === "base" ? "base-nova" : "radix-nova"
  const presetUrl = PLUM_CONFIG.registryUrl.replace("{style}", styleDir).replace("{name}", "init")
  const dx = dlxPrefix(pm)

  const newAppCmd = `${dx} shadcn@latest create -n my-app -t vite -b ${base} \\\n  --preset ${presetUrl}\ncd my-app\n${dx} shadcn@latest add @plum/starter --overwrite\n${dx} shadcn@latest add @plum/app-shell @plum/admin-shell`

  const existingAppCmd = `git commit -am "before plum"\n${dx} shadcn@latest apply ${presetUrl} --only theme,font\n${dx} shadcn@latest add @plum/button --diff\n${dx} shadcn@latest add @plum/starter --overwrite`

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2">
          <Badge variant="default">Getting Started</Badge>
          <Badge variant="secondary">当前选择：{base === "base" ? "Base UI" : "Radix UI"} · {pm}</Badge>
        </div>
        <h1 className="mt-2 text-3xl font-black">上手与接入指南</h1>
        <p className="mt-2 text-sm text-(--pp-ink-muted)">
          Plum Pixel 支持 4 种接入方式：全新 shadcn 项目、已有 shadcn 项目平滑迁移、Ant Design 6 主题适配器，以及纯 Tailwind / CSS 变量引入。
        </p>
      </div>

      <Tabs defaultValue="new">
        <TabsList>
          <TabsTrigger value="new">1. 新建 shadcn 项目</TabsTrigger>
          <TabsTrigger value="existing">2. 已有项目迁移</TabsTrigger>
          <TabsTrigger value="antd">3. Ant Design 6</TabsTrigger>
          <TabsTrigger value="pipeline">4. 构建原理与纯 CSS</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-5 pt-2">
          <Panel title="第一步：用预设创建并安装 Starter">
            <p className="mb-3 text-sm text-(--pp-ink-muted)">
              右上角顶栏可随时切换 <b>Base UI / Radix</b> 底座与包管理器，下方命令会自动同步：
            </p>
            <CodeBlock code={newAppCmd} title={`新建项目 (${base})`} />
          </Panel>

          <Panel title="第二步：根组件放入 Provider 与使用规范">
            <DocMarkdown markdown={GUIDE_DOCS["getting-started"] ?? ""} />
          </Panel>
        </TabsContent>

        <TabsContent value="existing" className="space-y-5 pt-2">
          <Panel title="在已有 shadcn 项目中渐进替换">
            <p className="mb-3 text-sm text-(--pp-ink-muted)">
              先提交一次 git 方便对比；<code>apply --only theme,font</code> 只写入 Plum 的令牌、字体与圆角并登记 <code>@plum</code> 仓库，不会改动已有组件代码，随后可按需逐个 <code>--diff</code> 查看差异再覆盖：
            </p>
            <CodeBlock code={existingAppCmd} title="已有项目迁移" />
          </Panel>
        </TabsContent>

        <TabsContent value="antd" className="space-y-5 pt-2">
          <Panel title="Ant Design 6 适配器 (<PlumAntd>)">
            <DocMarkdown markdown={GUIDE_DOCS["antd"] ?? ""} />
          </Panel>
        </TabsContent>

        <TabsContent value="pipeline" className="space-y-5 pt-2">
          <Panel title="shadcn 风格编译流水线原理">
            <DocMarkdown markdown={GUIDE_DOCS["shadcn"] ?? ""} />
          </Panel>
        </TabsContent>
      </Tabs>
    </div>
  )
}
