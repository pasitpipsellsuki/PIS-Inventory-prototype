export type SettingItems = {
  input: string
  select: string
  limitCharecter: number
  number: {
    isDecimal: boolean
    isMin: boolean
    isMax: boolean
    minValue: string
    maxValue: string
  }
}
