export const capitalize = (value : string) => {
  if (!value) return ''
  const stringValue = value.toString()

  return stringValue.charAt(0).toUpperCase() + stringValue.slice(1)
}


export const truncateText = (value : string, limit = 20) => {
  let vowels = 0
  let consonant = 0

  for (let i = 0; i < value.length; i += 1) {
    const item = value[i]
    if (consonant < limit) {
      // eslint-disable-next-line no-misleading-character-class
      if (/[^\u0E31\u0E34-\u0E3E\u0E47-\u0E4E]/g.test(item)) {
        consonant += 1
      } else {
        vowels += 1
      }
    }
  }
  const count = consonant + vowels

  let NewString = value
  if (value.length > count) {
    NewString = `${value.substring(0, count)}...`
  }

  return NewString
}
