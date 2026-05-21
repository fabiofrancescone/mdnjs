import fs from "fs"
import path from "path"

const DOCS_PATH = path.join(process.cwd(), "content/docs")

export type DocNode = {
  title: string
  path: string
  children?: DocNode[]
}

function walk(dir: string, basePath = ""): DocNode[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true })

  return entries.map((entry) => {
    const fullPath = path.join(dir, entry.name)
    const routePath = path.join(basePath, entry.name.replace(".md", ""))

    if (entry.isDirectory()) {
      return {
        title: entry.name,
        path: "",
        children: walk(fullPath, routePath),
      }
    }

    return {
      title: entry.name.replace(".md", ""),
      path: routePath,
    }
  })
}

export function getDocsTree(): DocNode[] {
  return walk(DOCS_PATH)
}
