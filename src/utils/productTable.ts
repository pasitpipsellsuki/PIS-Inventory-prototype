import { getConvertDateAndTime, toBasicISOString } from '@/utils/convertValue'

export function formatNumberWithComma(number: string): string {
  return number.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export function convertNumberToString(number: number): string {
  return Number.isInteger(number) ? number.toString() : number.toFixed(2)
}

export function calculateMinMaxPrice(products: { price: number }[]): string {
  const numProducts = products.length

  if (numProducts === 0) return ''

  const prices: number[] = products.map((product) => product.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  const formattedMinPrice = formatNumberWithComma(convertNumberToString(minPrice))
  const formattedMaxPrice = formatNumberWithComma(convertNumberToString(maxPrice))

  return numProducts === 1 || minPrice === maxPrice
    ? formattedMinPrice
    : `${formattedMinPrice} - ${formattedMaxPrice}`
}

export function getUpdatedDate(dateISO: string): string {
  const basicDateISO = toBasicISOString(dateISO)
  const { date } = getConvertDateAndTime(basicDateISO)
  return date
}

export function getUpdatedTime(dateISO: string): string {
  const basicDateISO = toBasicISOString(dateISO)
  const { time } = getConvertDateAndTime(basicDateISO)
  return time
}
