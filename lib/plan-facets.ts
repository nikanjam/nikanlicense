import type { Plan } from '@/lib/queries'

export type PlanIconKey =
  | 'exclusive'
  | 'shared'
  | 'storage'
  | 'api'
  | 'device'
  | 'coins'
  | 'package'
  | 'instant'
  | 'default'

export type PlanView = {
  plan: Plan
  durationLabel: string | null
  durationKey: string | null
  durationDays: number | null
  months: number | null
  tier: string | null
  traits: string[]
  chips: string[]
  icon: PlanIconKey
  monthlyPrice: number | null
}

export type PlanGroup = {
  key: string
  label: string
  minPrice: number
  plans: PlanView[]
}

export type PlanGrouping = {
  label: string
  groups: PlanGroup[]
}

const NUMBER_WORDS: Record<string, number> = {
  یک: 1,
  دو: 2,
  سه: 3,
  چهار: 4,
  پنج: 5,
  شش: 6,
  هفت: 7,
  هشت: 8,
  نه: 9,
  ده: 10,
  یازده: 11,
  دوازده: 12,
}

const DURATION_RE =
  /(یازده|دوازده|\d{1,3}|یک|دو|سه|چهار|پنج|شش|هفت|هشت|نه|ده)[\s\u200c-]*(ماهه|ماه|روزه|روز|ساله|سال)/u

const NOISE_RE = /قابل تمدید|بدون تعویض اکانت/
const TIER_TOKEN_RE = /^(plus|pro|premium|super|ultra(?:\s*\d+x)?|max|duo|essential|all apps)$/i

const TIER_PATTERNS: RegExp[] = [
  /Google AI\s+(?:Ultra(?:\s*\d+x)?|Pro|Plus)/i,
  /Premium\s*4K\s*Ultra\s*HD/i,
  /\bAI\s+(?:Plus|Pro)\b/i,
  /\bAll Apps\b/i,
  /\bSuper Duolingo\b/i,
  /\biCloud\+?\s*Plus\b/i,
  /\bMAX\b/i,
  /\bEssential\b/i,
  /\b(?:Premium|Plus|Ultra(?:\s*\d+x)?|Pro|Super)\b/i,
]

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
}

function clean(value: string) {
  return value
    .replace(/\s+/g, ' ')
    .replace(/^[\s\-–—·,،:]+|[\s\-–—·,،:]+$/g, '')
    .trim()
}

function uniq(values: string[]) {
  const seen = new Set<string>()
  return values.filter((value) => {
    const key = value.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function canonicalTier(raw: string) {
  const cleaned = clean(raw)
  const lower = cleaned.toLowerCase()
  if (lower === 'max') return 'MAX'
  if (lower === 'all apps') return 'All Apps'
  if (lower === 'super duolingo') return 'Super Duolingo'
  if (lower === 'premium 4k ultra hd') return 'Premium 4K Ultra HD'
  if (lower.startsWith('google ai')) return cleaned.replace(/^google ai/i, 'Google AI')
  if (lower.startsWith('icloud')) return cleaned.replace(/^icloud/i, 'iCloud')
  if (lower.startsWith('ai ')) return cleaned.replace(/^ai/i, 'AI')
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase()
}

function parseDuration(text: string) {
  const match = text.match(DURATION_RE)
  if (!match) return null
  const rawAmount = match[1]
  const unit = match[2]
  const amount = /^\d+$/.test(rawAmount) ? Number(rawAmount) : NUMBER_WORDS[rawAmount]
  if (!amount) return null

  let days: number
  if (unit.startsWith('روز')) days = amount
  else if (unit.startsWith('سال')) days = amount * 365
  else days = amount * 30

  if (days < 30) {
    return { match: match[0], label: `${days} روزه`, days, months: null }
  }

  const months = Math.max(1, Math.round(days / 30))
  const label = months % 12 === 0 ? `${months / 12} ساله` : `${months} ماهه`
  return { match: match[0], label, days, months }
}

function chipPriority(chip: string) {
  if (/WEB|APP|OS|فقط|دستگاه|کاربره|فمیلی|انفرادی|پرسونال|GB|TB|دلار|جم|عدد/i.test(chip)) return 0
  if (/آنی|⚡|ضمانت|ارسال|قانونی/.test(chip)) return 1
  return 2
}

function pickIcon(traits: string[], chips: string[]): PlanIconKey {
  const traitText = traits.join(' ')
  const all = `${traitText} ${chips.join(' ')}`
  if (/اختصاصی/.test(traitText)) return 'exclusive'
  if (/اشتراکی|فمیلی|کاربره|انفرادی|Duo\b|Family/i.test(all)) return 'shared'
  if (/GB|TB\b/i.test(all)) return 'storage'
  if (/\bAPI\b/i.test(all)) return 'api'
  if (/دستگاه/.test(all)) return 'device'
  if (/جم|دلار|اعتبار/.test(all)) return 'coins'
  if (/پیش ساخته|آماده/.test(all)) return 'package'
  if (/شارژ|آنی|فعال|ارسال|پرداخت/.test(all)) return 'instant'
  return 'default'
}

function analyzePlan(plan: Plan): PlanView {
  const text = normalizeDigits(plan.label)
  const duration = parseDuration(text)
  let tier: string | null = null
  const traits: string[] = []
  const details: string[] = []

  const segments = text
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean)

  for (const segment of segments) {
    let rest = duration ? segment.replace(duration.match, ' ') : segment

    if (!tier) {
      for (const pattern of TIER_PATTERNS) {
        const match = rest.match(pattern)
        if (match) {
          tier = canonicalTier(match[0])
          rest = rest.replace(match[0], ' ')
          break
        }
      }
    }

    const detailMatches = [...rest.matchAll(/\(([^)]+)\)|\[([^\]]+)\]/g)]
    const main = clean(rest.replace(/\([^)]*\)|\[[^\]]*\]/g, ' '))

    for (const detailMatch of detailMatches) {
      const value = clean(detailMatch[1] ?? detailMatch[2] ?? '')
      if (!value) continue
      if (NOISE_RE.test(value)) continue
      if (TIER_TOKEN_RE.test(value)) continue
      if (tier && value.toLowerCase() === tier.toLowerCase()) continue
      details.push(value)
    }

    if (main && !(tier && main.toLowerCase() === tier.toLowerCase())) {
      traits.push(main)
    }
  }

  let finalTraits = uniq(traits)
  let finalDetails = uniq(details)

  // Some labels put the variant in parentheses after the tier, e.g. "Plus (شارژ اکانت شما)".
  if (finalTraits.length === 0 && finalDetails.length > 0) {
    const preferred = finalDetails.findIndex((detail) => !/آنی|⚡|ارسال/.test(detail))
    const index = preferred === -1 ? 0 : preferred
    finalTraits = [finalDetails[index]]
    finalDetails = finalDetails.filter((_, detailIndex) => detailIndex !== index)
  }

  const chips = [...finalDetails].sort((a, b) => chipPriority(a) - chipPriority(b)).slice(0, 4)
  const months = duration?.months ?? null

  return {
    plan,
    durationLabel: duration?.label ?? null,
    durationKey: duration ? (duration.months ? `m:${duration.months}` : `d:${duration.days}`) : null,
    durationDays: duration?.days ?? null,
    months,
    tier,
    traits: finalTraits.slice(0, 3),
    chips,
    icon: pickIcon(finalTraits, chips),
    monthlyPrice: months && months > 1 ? Math.round(plan.price / months) : null,
  }
}

export function parsePlans(plans: Plan[]): PlanView[] {
  return plans.map(analyzePlan)
}

function buildGroup(key: string, label: string, plans: PlanView[]): PlanGroup {
  return {
    key,
    label,
    minPrice: Math.min(...plans.map((view) => view.plan.price)),
    plans,
  }
}

export function buildPlanGrouping(views: PlanView[]): PlanGrouping | null {
  if (views.length < 2) return null

  const tiers = uniq(views.map((view) => view.tier).filter((tier): tier is string => Boolean(tier)))
  const untiered = views.filter((view) => !view.tier)

  if (tiers.length >= 2 && tiers.length <= 6 && untiered.length / views.length <= 0.35) {
    const groups = tiers.map((tier) =>
      buildGroup(
        `tier:${tier}`,
        tier,
        views.filter((view) => view.tier === tier),
      ),
    )
    if (untiered.length > 0) {
      groups.push(buildGroup('tier:other', 'سایر گزینه‌ها', untiered))
    }
    const order = new Map(views.map((view, index) => [view.plan.id, index]))
    groups.sort(
      (a, b) =>
        (order.get(a.plans[0].plan.id) ?? 0) - (order.get(b.plans[0].plan.id) ?? 0),
    )
    return { label: 'نوع اشتراک', groups }
  }

  const timed = views.filter((view) => view.durationKey !== null)
  const buckets = new Map<string, PlanView[]>()
  for (const view of timed) {
    const key = view.durationKey as string
    buckets.set(key, [...(buckets.get(key) ?? []), view])
  }

  if (buckets.size >= 2) {
    const groups = [...buckets.entries()]
      .sort(([, a], [, b]) => (a[0].durationDays ?? 0) - (b[0].durationDays ?? 0))
      .map(([key, plans]) =>
        buildGroup(`duration:${key}`, plans[0].durationLabel ?? '', plans),
      )
    const ongoing = views.filter((view) => view.durationKey === null)
    if (ongoing.length > 0) {
      groups.push(buildGroup('duration:other', 'بدون دوره', ongoing))
    }
    return { label: 'مدت اشتراک', groups }
  }

  return null
}
