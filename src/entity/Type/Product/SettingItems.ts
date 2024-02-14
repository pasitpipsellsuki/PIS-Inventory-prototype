export type SettingItems = {
  input: { value: string; isErr: boolean }
  select: string
  required: boolean
  showSettingSelect: boolean
  text: { isLimit: boolean; limitCharecter: number; isErr: boolean }
  date: { isDate: boolean; amount: number; isErr: boolean }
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
