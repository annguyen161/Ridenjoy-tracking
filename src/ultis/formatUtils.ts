import dayjs from 'dayjs'
import { currency as SGDcurrency } from './unitUtils'

export const formatDay = (date: string | Date) => {
  return dayjs(date).format('YYYY-MM-DD')
}

export const formatDayTime = (dayTime: string | Date) =>
  dayjs(dayTime).format('YYYY-MM-DD HH:mm:ss')

export const formatNumber = (number: number | undefined) => {
  const newNumber = new Intl.NumberFormat('en-US').format(Number(number))
  return newNumber
}

export const formatQuantity = (num: number) => {
  const map = [
    { suffix: 'T', threshold: 1e12 },
    { suffix: 'B', threshold: 1e9 },
    { suffix: 'M', threshold: 1e6 },
    { suffix: 'K', threshold: 1e3 },
  ]

  const found = map.find((x) => Math.abs(num) >= x.threshold)
  if (found) {
    const formatted = (num / found.threshold).toFixed(1) + found.suffix
    return formatted
  }
  return num
}

export const formatCurrency = (number: number | undefined) => {
  const currency = new Intl.NumberFormat('en-US').format(Number(number))
  return `${SGDcurrency}${currency}`
}
