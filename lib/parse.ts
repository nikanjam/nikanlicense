const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

export function toLatinDigits(input: string) {
  return input
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)))
}

export function fieldText(formData: FormData, name: string, maxLength = 2000) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export function fieldNumber(formData: FormData, name: string): number | null {
  const value = formData.get(name)
  if (typeof value !== 'string') return null
  const clean = toLatinDigits(value).replace(/[^\d]/g, '')
  if (!clean) return null
  const parsed = Number(clean)
  return Number.isSafeInteger(parsed) ? parsed : null
}

export function fieldBool(formData: FormData, name: string) {
  return formData.get(name) === 'on' || formData.get(name) === 'true'
}
