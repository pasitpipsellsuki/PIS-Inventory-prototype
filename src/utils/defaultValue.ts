import type { SettingItems } from '@/entity/Type/Product/SettingItems'

export const defaultCustomInput: SettingItems = {
  select: 'text',
  input: { value: '', isErr: false },
  showSettingSelect: false,
  text: {
    isLimit: false,
    limitCharecter: null,
    isErr: false,
    isRequire: false,
    errMsg: ''
  },
  email: { isRequire: false },
  mobile: { isRequire: false },
  number: {
    isDecimal: false,
    isMin: false,
    isMax: false,
    isRequire: false,
    errMin: false,
    errMax: false,
    isEditing: false,
    minValue: '',
    maxValue: '',
    errMinMsg: '',
    errMaxMsg: ''
  },
  date: {
    isDate: false,
    amount: null,
    isErr: false,
    isRequire: false,
    errMsg: ''
  },
  singleChoice: {
    choices: [{ text: '', isErr: false }],
    isRequire: false
  },
  multiChoice: {
    choices: [{ text: '', isErr: false }],
    isRequire: false
  }
}
