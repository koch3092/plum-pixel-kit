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
          <Badge variant="default">接入说明</Badge>
          <Badge variant="secondary">当前选择：{base === "base" ? "Base UI" : "Radix UI"} · {pm}</Badge>
        </div>
        <h1 className="mt-2 text-3xl font-black">怎么接进你的项目</h1>
        <p className="mt-2 text-sm text-(--pp-ink-muted)">
          按你的项目现状选一种就行：新建 React 项目、老的 shadcn 项目逐步替换、Ant Design 6 老项目换皮肤，或者只引 CSS 变量自己写。
        </p>
      </div>

      <Tabs defaultValue="new">
        <TabsList>
          <TabsTrigger value="new">1. 新建项目</TabsTrigger>
          <TabsTrigger value="existing">2. 老项目替换</TabsTrigger>
          <TabsTrigger value="antd">3. Ant Design 6</TabsTrigger>
          <TabsTrigger value="pipeline">4. 编译细节与纯 CSS</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-5 pt-2">
          <Panel title="第一步：初始化项目并装入常用组件">
            <p className="mb-3 text-sm text-(--pp-ink-muted)">
              右上角顶栏可以切换 <b>Base UI / Radix</b>，下面生成的命令会自动跟着变：
            </p>
            <CodeBlock code={newAppCmd} title={`新建项目 (${base})`} />
          </Panel>

          <Panel title="第二步：挂上根组件并开始写页面">
            <DocMarkdown markdown={GUIDE_DOCS["getting-started"] ?? ""} />
          </Panel>
        </TabsContent>

        <TabsContent value="existing" className="space-y-5 pt-2">
          <Panel title="在已有 shadcn 项目里一个一个换">
            <p className="mb-3 text-sm text-(--pp-ink-muted)">
              先提交一次 Git 方便对比回退；<code>apply --only theme,font</code> 只更新颜色、字体和圆角，不会动你现有的组件代码，之后可以先用 <code>--diff</code> 看差异再决定要不要覆盖：
            </p>
            <CodeBlock code={existingAppCmd} title="老项目接入" />
          </Panel>
        </TabsContent>

        <TabsContent value="antd" className="space-y-5 pt-2">
          <Panel title="Ant Design 6 换肤适配器 (<PlumAntd>)">
            <DocMarkdown markdown={GUIDE_DOCS["antd"] ?? ""} />
          </Panel>
        </TabsContent>

        <TabsContent value="pipeline" className="space-y-5 pt-2">
          <Panel title="这套组件库是怎么编译出来的">
            <DocMarkdown markdown={GUIDE_DOCS["shadcn"] ?? ""} />
          </Panel>
        </TabsContent>
      </Tabs>
    </div>
  )
}
