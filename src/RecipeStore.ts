// Node/Express + TypeScript recipe API (build variant 2)

export interface Recipe {
  id: number
  name: string
  owner?: string
}

const items: Recipe[] = []
let seq = 0

export function all(): Recipe[] {
  return items
}

export function add(name: string): Recipe {
  const item: Recipe = { id: ++seq, name }
  items.push(item)
  return item
}
