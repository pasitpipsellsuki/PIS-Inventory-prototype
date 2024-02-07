export type SettingItems = {
  input: string
  select: string
  limitCharecter: number
  number: SettingNumber
}

export type SettingNumber = {
  isDecimal: boolean
  isMin: boolean
  isMax: boolean
  minValue: string
  maxValue: string
}

export type settingNumberArr = {
  isDecimal: boolean
  isMin: boolean
  isMax: boolean
  minValue: number
  maxValue: number
}

export type settingSelectOption = {
  select: string
  text: string
}
