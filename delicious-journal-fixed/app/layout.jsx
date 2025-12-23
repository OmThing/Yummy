export const metadata = {
  title: 'Delicious · A Journal of Culinary Science',
  description: 'Where gastronomy meets academic rigor.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body className="font-sans">
        <header className="bg-white border-b">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="font-serif text-2xl">Delicious</h1>
            <ul className="flex gap-6 text-sm text-gray-700">
              <li>美食遨游</li>
              <li>最新研究</li>
              <li>文章分类</li>
              <li>作者指南</li>
              <li>关于我们</li>
            </ul>
          </nav>
        </header>
        <main className="max-w-7xl mx-auto px-6 py-10">{children}</main>
        <footer className="border-t py-6 text-center text-xs text-gray-500">
          © Delicious Journal
        </footer>
      </body>
    </html>
  )
}
