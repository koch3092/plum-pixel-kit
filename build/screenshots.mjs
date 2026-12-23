#!/usr/bin/env node
// Regenerate docs/images/hero.png and docs/images/components.png from the real compiled
// Plum Pixel components in site/dist via headless Chrome over a local file:// HTML bundle.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const ROOT = path.resolve(import.meta.dirname, "..")
const DIST = path.join(ROOT, "site/dist")
const OUT_DIR = path.join(ROOT, "docs/images")

const CHROME_CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
]
const chrome = CHROME_CANDIDATES.find((p) => fs.existsSync(p))
if (!chrome) {
  console.error("Chrome binary not found; cannot regenerate docs/images/*.png")
  process.exit(1)
}

const assetsDir = path.join(DIST, "assets")
const cssFile = fs.readdirSync(assetsDir).find((f) => f.endsWith(".css"))
const jsFile = fs.readdirSync(assetsDir).find((f) => f.endsWith(".js"))
if (!cssFile || !jsFile) {
  console.error("Run `npm run site:build` before `npm run docs:images`.")
  process.exit(1)
}

const css = fs.readFileSync(path.join(assetsDir, cssFile), "utf8")
let js = fs.readFileSync(path.join(assetsDir, jsFile), "utf8")

// Inline character PNGs as data URLs so file:// rendering needs zero external path resolution
for (const dino of ["doux", "mort", "targ", "vita"]) {
  const pngPath = path.join(ROOT, "assets/Characters", `${dino}.png`)
  if (fs.existsSync(pngPath)) {
    const b64 = fs.readFileSync(pngPath).toString("base64")
    js = js.replaceAll(`./assets/Characters/${dino}.png`, `data:image/png;base64,${b64}`)
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "plum-shots-"))

const SHOTS = [
  { kind: "hero", out: "hero.png", width: 1520, height: 740 },
  { kind: "components", out: "components.png", width: 1660, height: 1140 },
]

try {
  for (const shot of SHOTS) {
    const htmlPath = path.join(tmpDir, `${shot.kind}.html`)
    const safeJs = js.replace(/<\/script>/gi, "<\\/script>")
    const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<style>
html, body { margin: 0; padding: 0; overflow: hidden; background: #efeae6; }
${css}
</style>
<script>location.hash = "#/shots/${shot.kind}";</script>
</head>
<body>
<div id="root"></div>
<script type="module">${safeJs}</script>
</body>
</html>`
    fs.writeFileSync(htmlPath, html, "utf8")

    const dest = path.join(OUT_DIR, shot.out)
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=2",
        `--window-size=${shot.width},${shot.height}`,
        "--virtual-time-budget=2000",
        `--screenshot=${dest}`,
        `file://${htmlPath}`,
      ],
      { stdio: "ignore" }
    )
    const sizeKB = Math.round(fs.statSync(dest).size / 1024)
    console.log(`docs:images → docs/images/${shot.out} (${shot.width}x${shot.height} @2x, ${sizeKB} KB)`)
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true })
}
