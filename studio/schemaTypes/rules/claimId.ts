import type {StringRule} from 'sanity'

const CLAIM_TRIGGER = /\b(UPI|QR|no hardware|24 hours)\b/i

export const claimIdRule = (rule: StringRule) =>
  rule.custom((value, context) => {
    if (value) {
      return /^C-\d{3}$/.test(value)
        ? true
        : {message: 'Use the format C-000, for example C-005.', level: 'warning'}
    }
    const title = (context.parent as {title?: string} | undefined)?.title ?? ''
    if (!CLAIM_TRIGGER.test(title)) return true
    return {
      message:
        'This mentions UPI, QR, "no hardware" or "24 hours". Add its claim ID from the claims register.',
      level: 'warning',
    }
  })
