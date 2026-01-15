import dayjs from 'dayjs'

export const calculateTimeAgo = (date: string) => {
  const units = ['year', 'month', 'day', 'hour', 'minute']
  for (const unit of units) {
    const diff = dayjs().diff(date, unit as any)
    if (diff > 0) {
      return { time: diff, unit: `home.${unit}` }
    }
  }
  return { time: '', unit: 'home.justPosted' }
}

export const calculateTimeAgoStandfor = (date: string) => {
  const unitsStandfor = {
    year: 'yr',
    month: 'mo',
    day: 'd',
    hour: 'hr',
    minute: 'm',
  }
  const units = ['year', 'month', 'day', 'hour', 'minute']
  for (const unit of units) {
    const diff = dayjs().diff(date, unit as any)
    if (diff > 0) {
      return { time: diff, unit: unitsStandfor[unit] }
    }
  }
}

export const timePost = (date: string) => {
  return dayjs(date).format('MMMM D, YYYY')
}

export const checkDayStartEvent = (startDate: Date, date: Date) => {
  return dayjs(date).isBefore(startDate)
}

export const formatDayTimeOrder = (dayTime: string | Date) =>
  dayjs(dayTime).format('YYYY/MM/DD HH:mm')

export const formatTimeToNumber = (timeString: string | undefined) => {
  if (!timeString) return 0

  const timeParts = timeString.split(' ')

  const hours = parseInt(timeParts[0].replace('h', '').trim())
  const minutes = parseInt(timeParts[1].replace('m', '').trim())

  return hours * 60 + minutes
}

export const formatTime = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}
