import { getDocsTree } from "@/lib/docsTree"
import Sidebar from "@/components/Sidebar"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const tree = getDocsTree()

  return (
    <div style={{ display: "flex" }}>
      <Sidebar tree={tree} />

      <main style={{ flex: 1, padding: 24 }}>{children}</main>
    </div>
  )
}
