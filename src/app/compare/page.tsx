import Link from 'next/link'
import { getAllComparisons } from '@/lib/compare'

export const metadata = {
  title: 'Compare AI Tools | AI Hub',
}

export default function CompareIndex() {
  const comparisons = getAllComparisons()

  return (
    <div style={{ paddingTop: '2rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>AI Software Comparisons</h1>
      <div className="grid">
        {comparisons.map(comp => (
          <Link key={comp.id} href={`/compare/${comp.id}`} className="glass-panel" style={{ display: 'block', transition: 'transform 0.2s' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>{comp.title}</h2>
            <p style={{ color: '#cbd5e1' }}>{comp.summary.substring(0, 100)}...</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(59, 130, 246, 0.2)', borderRadius: '999px', fontSize: '0.875rem' }}>{comp.toolA.name}</span>
              <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '999px', fontSize: '0.875rem' }}>{comp.toolB.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
