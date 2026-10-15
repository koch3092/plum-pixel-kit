#!/usr/bin/env node
// Plum Pixel — end-to-end check, the way a new project uses the kit (docs/getting-started.md):
//   shadcn create --preset <registry>/<base>-nova/init.json → add @plum/starter + shells → typecheck + build.
// Runs once for Base UI and once for Radix, in .verify/ (deleted afterwards unless --keep).
//
//   npm run verify                                   test the registry/ folder in this kit (served locally)
//   npm run verify -- --registry <url with {style}>  test a hosted copy, e.g. the GitHub raw URL
//   options: --base base|radix   --shadcn 4.21.5   --keep
import { spawn } from "node:child_process"
import fs from "node:fs"
import http from "node:http"
import path from "node:path"

const ROOT = path.resolve(import.meta.dirname, "..")
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > 0 ? process.argv[i + 1] : fallback
}
const KEEP = process.argv.includes("--keep")
const BASES = arg("base") ? [arg("base")] : ["base", "radix"]
const SHADCN = `shadcn@${arg("shadcn", "latest")}`
const WORK = path.join(ROOT, ".verify")

function run(cmd, args, cwd, log) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd, shell: process.platform === "win32", env: { ...process.env, CI: "1" } })
    let out = ""
    child.stdout.on("data", (d) => (out += d))
    child.stderr.on("data", (d) => (out += d))
    child.on("close", (code) => {
      fs.appendFileSync(log, `\n$ ${cmd} ${args.join(" ")}\n${out}\n[exit ${code}]\n`)
      resolve({ code, out })
    })
  })
}

// Serve this kit's registry/ when no URL is given.
// The init preset carries the registry URL from plum.config.json; when serving locally, swap in our own.
const CONFIGURED = JSON.parse(fs.readFileSync(path.join(ROOT, "plum.config.json"), "utf8")).registryUrl
let registry = arg("registry")
let server
if (!registry) {
  const dir = path.join(ROOT, "registry")
  server = http.createServer((req, res) => {
    const file = path.join(dir, decodeURIComponent(req.url.split("?")[0]))
    if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404)
      return res.end("not found")
    }
    res.writeHead(200, { "content-type": "application/json" })
    res.end(fs.readFileSync(file, "utf8").split(CONFIGURED).join(registry))
  })
  await new Promise((r) => server.listen(0, "127.0.0.1", r))
  registry = `http://127.0.0.1:${server.address().port}/r/{style}/{name}.json`
}

// A page that uses the theme, Plum-styled shadcn components, composites and a shell,
// with the root providers from docs/getting-started.md step 4.
const SMOKE = `import * as React from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Toaster } from "@/components/ui/sonner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"
import { LevelBadge, Stars } from "@/components/plum/marks"
import { ActionBar, LiveChip } from "@/components/plum/notices"
import { OptionCard, OptionGroup } from "@/components/plum/option-card"
import { Panel } from "@/components/plum/panel"
import { PickerRow } from "@/components/plum/picker-row"
import { PixelAvatar } from "@/components/plum/pixel-avatar"
import { PixelArt, PixelIcon } from "@/components/plum/pixel-icon"
import { StatTile, StatTiles } from "@/components/plum/stat"
import { useMobileLayout } from "@/components/plum/use-mobile-layout"
import { AdminShell } from "@/components/recipes/admin-shell"
import { AppShell, UserChip } from "@/components/recipes/app-shell"

const NAV = [
  { key: "focus", label: "专注", icon: "dashboard" },
  { key: "challenges", label: "挑战", icon: "puzzle" },
  { key: "goals", label: "目标", icon: "target" },
  { key: "settings", label: "设置", icon: "gear" },
]

function Player() {
  const [active, setActive] = React.useState("focus")
  const [mode, setMode] = React.useState("deep")
  const mobile = useMobileLayout()
  return (
    <AppShell
      title="开始专注"
      nav={NAV}
      active={active}
      onNavigate={(k) => setActive(k)}
      withActionBar
      brand={{ mark: <PixelArt art="planet" size={32} />, name: "小行星", sub: "专注 · 打卡" }}
      me={{ avatar: <PixelAvatar art="cat" size={36} />, title: "个人信息", sub: "早睡早起 · 新手" }}
      right={<><LiveChip>剩 12:34</LiveChip><Button variant="secondary" size="sm"><PixelIcon name="friends" /> 好友 <Badge variant="count">2</Badge></Button><UserChip avatar={<PixelAvatar art="cat" size={36} />} name="早睡早起" badge={<LevelBadge level={0}>新手</LevelBadge>} /></>}
      mobileRight={<LiveChip>剩 12:34</LiveChip>}
    >
      <div className="grid grid-cols-[1fr_340px] gap-6 mobile:grid-cols-1 mobile:gap-3">
        <Panel title="选择模式">
          <OptionGroup label="专注" columns={3}>
            <OptionCard title="番茄钟" description="25 分钟 · 休息 5 分钟" selected={mode === "pomodoro"} onSelect={() => setMode("pomodoro")} />
            <OptionCard title="深度专注" description="50 分钟 · 休息 10 分钟" selected={mode === "deep"} onSelect={() => setMode("deep")} />
            <OptionCard title="自由计时" description="不限时 · 即将上线" disabled />
          </OptionGroup>
          <div className="mt-4"><PickerRow media={<PixelAvatar art="rocket" size={52} />} title="小火箭" sub={<><Stars n={2} /> · 均衡</>} /></div>
        </Panel>
        <Panel title="本周统计">
          <StatTiles className="grid-cols-2"><StatTile label="完成率" value="43.6%" /><StatTile label="完成 / 中断" value="24 次 / 28 次" mobileValue="24/28" /></StatTiles>
          <Progress value={44} className="mt-4" />
          {!mobile && <Button size="lg" className="mt-4 w-full shadow-pixel">开始专注</Button>}
        </Panel>
      </div>
      <Tabs defaultValue="a" className="mt-6">
        <TabsList><TabsTrigger value="a">专注</TabsTrigger><TabsTrigger value="b">回顾</TabsTrigger></TabsList>
        <TabsContent value="a">
          <Card><CardHeader><CardTitle>设置</CardTitle></CardHeader><CardContent className="flex flex-col gap-4">
            <Field><FieldLabel htmlFor="nick">昵称</FieldLabel><Input id="nick" placeholder="早睡早起" /><FieldDescription>2–12 个字</FieldDescription></Field>
            <div className="flex items-center gap-3"><Switch defaultChecked /><Checkbox defaultChecked /><Button variant="cream">稍后</Button><Badge variant="info">新</Badge></div>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="b"><Alert><AlertTitle>没有记录</AlertTitle><AlertDescription>完成一次专注再来看看。</AlertDescription></Alert></TabsContent>
      </Tabs>
      {mobile && <ActionBar action={<Button className="shadow-pixel-sm">开始专注</Button>}>已选：<b>深度专注 · 50 分钟</b></ActionBar>}
    </AppShell>
  )
}

function Admin() {
  return (
    <AdminShell title="小行星 · 后台" nav={NAV} active="focus" onNavigate={() => {}}>
      <Table>
        <TableHeader><TableRow><TableHead>用户</TableHead><TableHead>状态</TableHead></TableRow></TableHeader>
        <TableBody><TableRow><TableCell>早睡早起</TableCell><TableCell>完成</TableCell></TableRow></TableBody>
      </Table>
    </AdminShell>
  )
}

export default function App() {
  const admin = new URLSearchParams(location.search).has("admin")
  return (
    <TooltipProvider>
      {admin ? <Admin /> : <Player />}
      <Toaster position="top-center" />
    </TooltipProvider>
  )
}
`

const results = []
fs.rmSync(WORK, { recursive: true, force: true })
fs.mkdirSync(WORK, { recursive: true })
console.log(`Plum Pixel verify · registry ${registry} · ${SHADCN}\n`)

for (const base of BASES) {
  const dir = path.join(WORK, base)
  const app = path.join(dir, "app")
  const log = path.join(WORK, `${base}.log`)
  fs.mkdirSync(dir, { recursive: true })
  const preset = registry.replace("{style}", `${base}-nova`).replace("{name}", "init")
  const steps = [
    ["create --preset", () => run("npx", ["--yes", SHADCN, "create", "-n", "app", "-t", "vite", "-b", base, "--preset", preset, "--no-monorepo"], dir, log)],
    ["@plum in components.json", async () => {
      const cfg = JSON.parse(fs.readFileSync(path.join(app, "components.json"), "utf8"))
      const ok = cfg.registries?.["@plum"] === registry && cfg.style === `${base}-nova`
      return { code: ok ? 0 : 1, out: ok ? "" : `style ${cfg.style}, @plum ${JSON.stringify(cfg.registries?.["@plum"])}` }
    }],
    ["add starter + shells", () => run("npx", [SHADCN, "add", "@plum/starter", "@plum/app-shell", "@plum/admin-shell", "--overwrite", "--yes"], app, log)],
    ["index.css is Plum", async () => {
      const css = fs.readFileSync(path.join(app, "src/index.css"), "utf8")
      const problems = []
      for (const s of ["--pp-primary", "@custom-variant mobile", "--color-background: var(--background)", "--font-sans: var(--font-pp-sans)", "--radius-2xl: var(--pp-radius-2xl)"])
        if (!css.includes(s)) problems.push(`missing ${s}`)
      if (/Geist/.test(css)) problems.push("still loads Geist")
      for (const m of css.matchAll(/(--[\w-]+):\s*var\(\1\)/g)) problems.push(`self-reference ${m[1]}`)
      const dark = /\.dark\s*\{([^}]*)\}/.exec(css)?.[1] ?? ""
      if (/oklch|#[0-9a-f]{3,6}/i.test(dark)) problems.push(".dark still has its own colours")
      return { code: problems.length ? 1 : 0, out: problems.join("\n") }
    }],
    ["smoke page", async () => {
      fs.writeFileSync(path.join(app, "src/App.tsx"), SMOKE)
      return { code: 0, out: "" }
    }],
    ["typecheck + build", () => run("npm", ["run", "build"], app, log)],
  ]
  for (const [name, step] of steps) {
    process.stdout.write(`${base.padEnd(6)} ${name.padEnd(22)} `)
    const t = Date.now()
    const { code, out } = await step()
    const ok = code === 0
    console.log(`${ok ? "ok" : "FAILED"}  ${((Date.now() - t) / 1000).toFixed(0)}s`)
    results.push({ base, name, ok })
    if (!ok) {
      console.log(out.split("\n").filter(Boolean).slice(-15).map((l) => `         ${l}`).join("\n"))
      console.log(`         full log: ${path.relative(process.cwd(), log)}`)
      break
    }
  }
}

server?.close()
const failed = results.filter((r) => !r.ok)
console.log(failed.length ? `\n${failed.length} step(s) failed — see the logs in .verify/` : "\nAll passed.")
if (!KEEP && !failed.length) fs.rmSync(WORK, { recursive: true, force: true })
process.exit(failed.length ? 1 : 0)
