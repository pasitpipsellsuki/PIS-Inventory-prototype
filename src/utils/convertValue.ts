export function getConvertDateAndTime(
  dateString: string,
  dateType: 'TH' | 'EN' = 'TH',
  timeType: '12' | '24' = '24'
): { date: string; time: string } {
  const dateParts = dateString.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/)

  if (!dateParts) {
    throw new Error('Invalid date format')
  }

  let year: number = parseInt(dateParts[1], 10)
  let month: number = parseInt(dateParts[2], 10) - 1
  let day: number = parseInt(dateParts[3], 10)
  let hours: number = parseInt(dateParts[4], 10)
  let minutes: number = parseInt(dateParts[5], 10)

  const utcDate = new Date(Date.UTC(year, month, day, hours, minutes))

  const localDate = new Date(utcDate.getTime())

  year = localDate.getFullYear()
  month = localDate.getMonth() + 1
  day = localDate.getDate()
  hours = localDate.getHours()
  minutes = localDate.getMinutes()

  const thaiYear: number = year + 543
  const thaiMonths: string[] = [
    'ม.ค.',
    'ก.พ.',
    'มี.ค.',
    'เม.ย.',
    'พ.ค.',
    'มิ.ย.',
    'ก.ค.',
    'ส.ค.',
    'ก.ย.',
    'ต.ค.',
    'พ.ย.',
    'ธ.ค.'
  ]
  const englishMonths: string[] = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
  ]

  const formattedMonth: string =
    dateType === 'TH' ? thaiMonths[month - 1] : englishMonths[month - 1]
  const formattedYear: number = dateType === 'TH' ? thaiYear : year

  let period: string = ''
  if (timeType === '12') {
    period = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
  }

  const formattedTime: string =
    timeType === '24'
      ? `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
      : `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`

  const formattedDate: string = `${day} ${formattedMonth} ${formattedYear}`

  return {
    date: formattedDate,
    time: formattedTime
  }
}

export function toBasicISOString(extendedISOString: string): string {
  const date = new Date(extendedISOString)
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date format')
  }

  return date.toISOString().split('.')[0]
}

export function convertStringToFormattedNumber(
  value: string,
  isInteger: boolean = false
): string {
  value = filteredProductPriceLimit(value)

  const cleanedValue = value.replace(/[^\d.]/g, '')
  const parts = cleanedValue.split('.')

  if (parts.length > 1) {
    parts[1] = parts[1].substring(0, 2)
  }

  const formattedValue = parts.length > 1 ? parts[0] + '.' + parts[1] : parts[0]

  if (isInteger) return parts[0]

  return formattedValue
}

function filteredProductPriceLimit(value: string): string {
  let cleanedValue = value.trim().replace(/^0+(?=\d)/, '')

  const isDecimalNumber = cleanedValue.split('.').length > 1
  const integerVal = cleanedValue.split('.')[0]

  if (/^(0|[1-9]\d*)(\.\d+)?|^(\.\d+)$/.test(cleanedValue)) {
    if (isDecimalNumber) {
      cleanedValue = integerVal + '.' + cleanedValue.split('.')[1]
    }
    return cleanedValue
  } else {
    return ''
  }
}

export function addCommasToNumberString(value: string): string {
  return value.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',')
}

export function removeCommasFromNumberString(value: string): string {
  return value.replace(/[^0-9.]/g, '')
}

export function formatPriceInput(price: string): string {
  const raw = removeCommasFromNumberString(String(price))
  const formatted = convertStringToFormattedNumber(raw)
  return addCommasToNumberString(formatted)
}

// Convert variant to a single variant product

