import { getPostBySlug, getAllPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map(post => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const post = getPostBySlug(resolvedParams.slug)
  if (!post) return { title: 'Not Found' }
  return { title: `${post.title} | AI Hub` }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const post = getPostBySlug(resolvedParams.slug)
  
  if (!post) {
    notFound()
  }

  return (
    <article style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <Link href="/blog" style={{ color: 'var(--primary)', marginBottom: '2rem', display: 'inline-block' }}>← Back to Blog</Link>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: 1.2 }}>{post.title}</h1>
      <p style={{ color: '#94a3b8', marginBottom: '3rem' }}>{new Date(post.date).toLocaleDateString()}</p>
      
      <div className="markdown-content" style={{ lineHeight: 1.8, fontSize: '1.125rem' }}>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  )
}
