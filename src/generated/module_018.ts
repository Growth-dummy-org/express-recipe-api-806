// Auto-generated module 018 for Recipe

export const TAG_018 = 'recipe-018'

export interface Record018 {
  id: number
  label: string
  weight: number
}

export function compute018(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify018(r: Record018): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
