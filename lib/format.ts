const persianNumber = new Intl.NumberFormat('fa-IR')

export function formatToman(value: number) {
  return `${persianNumber.format(Math.round(value))} تومان`
}

export function formatNumber(value: number) {
  return persianNumber.format(value)
}

export function formatDate(value: Date | string) {
  const date = typeof value === 'string' ? new Date(value) : value
  return new Intl.DateTimeFormat('fa-IR', {
    dateStyle: 'medium',
    timeStyle: 'short',
    calendar: 'persian',
  }).format(date)
}
