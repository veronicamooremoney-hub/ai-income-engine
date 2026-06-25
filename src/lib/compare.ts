import fs from 'fs'
import path from 'path'

const dataPath = path.join(process.cwd(), 'data/products.json')

export interface ToolDetails {
  name: string
  price: string
  pros: string[]
  cons: string[]
  link: string
}

export interface Comparison {
  id: string
  title: string
  toolA: ToolDetails
  toolB: ToolDetails
  summary: string
}

export function getAllComparisons(): Comparison[] {
  if (!fs.existsSync(dataPath)) return []
  const data = fs.readFileSync(dataPath, 'utf8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export function getComparisonById(id: string): Comparison | null {
  const all = getAllComparisons()
  return all.find(c => c.id === id) || null
}
