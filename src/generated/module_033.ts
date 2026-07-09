// Auto-generated module 033 for Recipe

export const TAG_033 = 'recipe-033'

export interface Record033 {
  id: number
  label: string
  weight: number
}

export function compute033(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify033(r: Record033): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
