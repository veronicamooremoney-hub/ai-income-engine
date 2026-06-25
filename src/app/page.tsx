import Link from 'next/link'

export default function Home() {
  return (
    <div className="hero">
      <h1>Automate Your <br/><span className="highlight">Workflow with AI</span></h1>
      <p>
        Discover, compare, and learn about the most powerful artificial intelligence tools built for modern professionals and businesses.
      </p>
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
        <Link href="/blog" className="btn-primary">
          Read the Blog
        </Link>
        <Link href="/compare" className="btn-primary" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', boxShadow: 'none' }}>
          Compare Tools
        </Link>
      </div>

      <div className="grid">
        <div className="glass-panel">
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📝</div>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: '#fff' }}>Latest Reviews</h3>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Read in-depth reviews of the newest AI software hitting the market.</p>
          <Link href="/blog" style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Browse Articles →</Link>
        </div>
        <div className="glass-panel">
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚖️</div>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: '#fff' }}>Tool Comparisons</h3>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Not sure which SaaS to pick? We compare features and pricing side-by-side.</p>
          <Link href="/compare" style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>See Comparisons →</Link>
        </div>
      </div>
    </div>
  )
}
