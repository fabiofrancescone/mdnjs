"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

type Node = {
  title: string
  path: string
  children?: Node[]
}

function Item({ node }: { node: Node }) {
  const pathname = usePathname()

  const isActive = node.path && pathname === `/docs/${node.path}`

  return (
    <div style={{ marginLeft: 12 }}>
      {node.path && (
        <Link
          href={`/docs/${node.path}`}
          style={{
            display: "block",
            padding: "4px 6px",
            color: isActive ? "blue" : "black",
            fontWeight: isActive ? "bold" : "normal",
            textDecoration: "none",
          }}
        >
          {node.title}
        </Link>
      )}

      {node.children?.map((child, i) => (
        <Item key={i} node={child} />
      ))}
    </div>
  )
}

export default function Sidebar({ tree }: { tree: Node[] }) {
  return (
    <aside
      style={{
        width: 280,
        borderRight: "1px solid #ddd",
        padding: 12,
        height: "100vh",
        overflowY: "auto",
      }}
    >
      {tree.map((node, i) => (
        <Item key={i} node={node} />
      ))}
    </aside>
  )
}
