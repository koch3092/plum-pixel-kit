// Where the shadcn source lives. Default: vendor/shadcn-ui inside this kit (`npm run setup` fetches it);
// or point SHADCN_REPO at any checkout of github.com/shadcn-ui/ui.
import fs from "node:fs"
import path from "node:path"

export const PINNED = "4233ed1caded8c38f4bc14b14afe1f93ebcaf966" // the commit Plum Pixel was built and tested against

export function shadcnRegistry() {
  const repo = process.env.SHADCN_REPO ?? path.resolve(__dirname, "../vendor/shadcn-ui")
  const reg = path.join(repo, "apps/v4/registry")
  if (!fs.existsSync(path.join(reg, "styles/style-nova.css"))) {
    console.error(
      [
        `找不到 shadcn 源码：${reg}`,
        "先运行一次：npm run setup",
        "（或者自己 clone https://github.com/shadcn-ui/ui，然后设置 SHADCN_REPO=<那个文件夹>）",
      ].join("\n")
    )
    process.exit(1)
  }
  return reg
}
