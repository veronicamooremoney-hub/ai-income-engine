import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'AI Productivity Hub',
  description: 'The best AI tools and software for modern professionals.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em' }}>
              AI<span style={{ color: 'var(--primary)' }}>Hub</span>
            </Link>
            <nav className="nav-links">
              <Link href="/blog">Blog</Link>
              <Link href="/compare">Comparisons</Link>
            </nav>
            <button className="btn-primary">Subscribe</button>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
