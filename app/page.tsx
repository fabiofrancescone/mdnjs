import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import ReactMarkdown from 'react-markdown'

export default function HomePage() {
  const filePath = path.join(
    process.cwd(),
    'content/docs/index.md'
  )

  const source = fs.readFileSync(filePath, 'utf8')

  const { content, data } = matter(source)

  return (
    <article>
      <h1>{data.title}</h1>

      <ReactMarkdown>
        {content}
      </ReactMarkdown>
    </article>
  )
}
