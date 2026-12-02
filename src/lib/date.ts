const longDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
})

const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
})

const monthFormatter = new Intl.DateTimeFormat('ru-RU', {
  month: 'long',
  year: 'numeric',
})

export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function fromDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatHeaderDate(date: Date): string {
  return `Сегодня, ${longDateFormatter.format(date)}`
}

export function formatLongDate(date: Date): string {
  return longDateFormatter.format(date)
}

export function formatTaskDate(dateKey: string): string {
  return shortDateFormatter.format(fromDateKey(dateKey))
}

export function formatMonth(date: Date): string {
  const value = monthFormatter.format(date)
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function getMonthDays(date: Date): Array<number | null> {
  const year = date.getFullYear()
  const month = date.getMonth()
  const firstDay = new Date(year, month, 1)
  const mondayFirstOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cellCount = Math.ceil((mondayFirstOffset + daysInMonth) / 7) * 7

  return Array.from({ length: cellCount }, (_, index) => {
    const day = index - mondayFirstOffset + 1
    return day > 0 && day <= daysInMonth ? day : null
  })
}
