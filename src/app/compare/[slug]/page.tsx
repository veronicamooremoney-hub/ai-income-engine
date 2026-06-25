import { getComparisonById, getAllComparisons } from '@/lib/compare'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateStaticParams() {
  const comps = getAllComparisons()
  return comps.map(c => ({
    slug: c.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const comp = getComparisonById(resolvedParams.slug)
  if (!comp) return { title: 'Not Found' }
  return { title: `${comp.title} | AI Hub` }
}

export default async function ComparePost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const comp = getComparisonById(resolvedParams.slug)
  
  if (!comp) {
    notFound()
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <Link href="/compare" style={{ color: 'var(--primary)', marginBottom: '2rem', display: 'inline-block' }}>← Back to Comparisons</Link>
      <h1 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>{comp.title}</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {/* Tool A */}
        <div className="glass-panel">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#60a5fa' }}>{comp.toolA.name}</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 600 }}>{comp.toolA.price}</p>
          
          <h3 style={{ color: '#4ade80', marginBottom: '0.5rem' }}>Pros</h3>
          <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
            {comp.toolA.pros.map((pro, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{pro}</li>)}
          </ul>
          
          <h3 style={{ color: '#f87171', marginBottom: '0.5rem' }}>Cons</h3>
          <ul style={{ marginBottom: '2rem', paddingLeft: '1.5rem' }}>
            {comp.toolA.cons.map((con, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{con}</li>)}
          </ul>
          
          <a href={comp.toolA.link} className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>Get {comp.toolA.name}</a>
        </div>
        
        {/* Tool B */}
        <div className="glass-panel">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#c084fc' }}>{comp.toolB.name}</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 600 }}>{comp.toolB.price}</p>
          
          <h3 style={{ color: '#4ade80', marginBottom: '0.5rem' }}>Pros</h3>
          <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
            {comp.toolB.pros.map((pro, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{pro}</li>)}
          </ul>
          
          <h3 style={{ color: '#f87171', marginBottom: '0.5rem' }}>Cons</h3>
          <ul style={{ marginBottom: '2rem', paddingLeft: '1.5rem' }}>
            {comp.toolB.cons.map((con, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{con}</li>)}
          </ul>
          
          <a href={comp.toolB.link} className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>Get {comp.toolB.name}</a>
        </div>
      </div>
      
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>The Verdict</h2>
        <p style={{ lineHeight: 1.8, fontSize: '1.125rem' }}>{comp.summary}</p>
      </div>
    </div>
  )
}
