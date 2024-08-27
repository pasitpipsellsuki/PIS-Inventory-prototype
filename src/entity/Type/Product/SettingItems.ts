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
  errMsg: string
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
  errMinMsg: errorMsgSettingNumber
  errMaxMsg: errorMsgSettingNumber
}

export type errorMsgSettingNumber =
  | ''
  | 'EMPTY_NUMBER'
  | 'BELOW_MIN_INT'
  | 'BELOW_MIN_FLOAT'
  | 'OVER_MAX_INT'
  | 'OVER_MAX_FLOAT'
  | 'MIN_OVER_MAX'
  | 'MAX_LOWER_MIN'

export type SettingDate = {
  isDate: boolean
  amount: number | null
  isErr: boolean
  errMsg: string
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

export type storeSettingItems = {
  label: string
  required: boolean
  type: typeSelect

  isLimit?: boolean
  limit?: number
  isDecimal?: boolean
  isMax?: boolean
  isMin?: boolean
  max?: number
  min?: number
  isDate?: boolean
  amount?: number
  choices?: string[]
}

export type BodySettingText = {
  label: string
  type: 'text'
  required: boolean
  isLimit: boolean
  limit: number | null
}

export type BodySettingEmail = {
  label: string
  type: 'email'
  required: boolean
}

export type BodySettingMobile = {
  label: string
  type: 'mobile'
  required: boolean
}

export type BodySettingNumber = {
  label: string
  type: 'number'
  required: boolean
  isDecimal: boolean
  isMin: boolean
  isMax: boolean
  min: number
  max: number
}

export type BodySettingDate = {
  label: string
  type: 'date'
  required: boolean
  isDate: boolean
  amount: number | null
}

export type BodySettingSingleChoice = {
  label: string
  type: 'singleChoice'
  required: boolean
  choices: string[]
}

export type BodySettingMultiChoice = {
  label: string
  type: 'multiChoice'
  required: boolean
  choices: string[]
}
