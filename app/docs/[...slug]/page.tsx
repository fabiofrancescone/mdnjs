import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { notFound } from "next/navigation"
import rehypeRaw from "rehype-raw"

function getDocPath(slug?: string[]) {
  if (!slug || slug.length === 0) return null

  const base = path.join(process.cwd(), "content/docs", ...slug)

  if (fs.existsSync(base + ".md")) return base + ".md"
  if (fs.existsSync(path.join(base, "index.md")))
    return path.join(base, "index.md")
  if (fs.existsSync(path.join(base, "toc.md")))
    return path.join(base, "toc.md")

  return null
}

function loadDoc(slug?: string[]) {
  const filePath = getDocPath(slug)
  if (!filePath) return null

  const file = fs.readFileSync(filePath, "utf-8")
  const { content, data } = matter(file)

  return { content, data }
}

export default async function DocsPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params   // 🔴 IMPORTANT FIX

  const doc = loadDoc(slug)

  if (!doc) return notFound()

  return (
    <div style={{ maxWidth: 900, margin: "40px auto" }}>
      {doc.data?.title && <h1>{doc.data.title}</h1>}

      <article style={{
        maxWidth: 900,  margin: "40px auto",
        fontFamily: "system-ui",
        lineHeight: 1.6,
        }}>

        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
          {doc.content}
        </ReactMarkdown>
      </article>
    </div>
  )
}
