export type SettingItems = {
  input: string
  select: string
  required: boolean
  showSettingSelect: boolean
  text: { isLimit: boolean; limitCharecter: number }
  date: { isDate: boolean; amount: number }
  number: SettingNumber
  singleChoice: { text: string; isErr: boolean }[]
  multiChoice: { text: string; isErr: boolean }[]
}

export type SettingNumber = {
  isDecimal: boolean
  isMin: boolean
  isMax: boolean
  minValue: string
  maxValue: string
  errMin: boolean
  errMax: boolean
  minAddDecimal: boolean
  maxAddDecimal: boolean
  isEditing: boolean
}

export type settingSelectOption = {
  select: string
  text: string
}
