export type SettingItems = {
  select: typeSelect
  input: SettingInputField
  showSettingSelect: boolean
  text: SettingText
  email: SettingEmail
  mobile: SettingMobile
  number: SettingNumber
  date: SettingDate
  singleChoice: SettingSingleChoice
  multiChoice: SettingMultiChoice
  status: SettingStatus
}

export type typeSelect =
  | 'text'
  | 'email'
  | 'mobile'
  | 'number'
  | 'date'
  | 'singleChoice'
  | 'multiChoice'

export type settingSelectOption = {
  select: string
  text: string
}

export type SettingInputField = { value: string; isErr: boolean }

export type SettingText = {
  isLimit: boolean
  limitCharecter: number | null
  isErr: boolean
  isRequire: boolean
}

export type SettingEmail = { isRequire: boolean }

export type SettingMobile = { isRequire: boolean }

export type SettingNumber = {
  isDecimal: boolean
  isMin: boolean
  isMax: boolean
  isRequire: boolean
  errMin: boolean
  errMax: boolean
  isEditing: boolean
  minValue: string
  maxValue: string
  errMinMsg: string
  errMaxMsg: string
}

export type SettingDate = {
  isDate: boolean
  amount: number | null
  isErr: boolean
  isRequire: boolean
}

export type SettingSingleChoice = {
  choices: { text: string; isErr: boolean }[]
  isRequire: boolean
}

export type SettingMultiChoice = {
  choices: { text: string; isErr: boolean }[]
  isRequire: boolean
}

export type SettingStatus = {
  isNewItem: boolean
  isInterAction: boolean
}
