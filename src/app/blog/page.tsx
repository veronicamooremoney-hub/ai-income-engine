import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'

export const metadata = {
  title: 'Blog | AI Productivity Hub',
}

export default function BlogIndex() {
  const posts = getAllPosts()

  return (
    <div style={{ paddingTop: '2rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Latest Articles</h1>
      <div className="grid">
        {posts.map(post => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="glass-panel" style={{ display: 'block', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{post.title}</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem' }}>{new Date(post.date).toLocaleDateString()}</p>
            <p style={{ color: '#cbd5e1' }}>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
