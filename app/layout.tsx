import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <aside className="sidebar">
            <h2>Carbonio Docs</h2>
          </aside>

          <main className="content">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
