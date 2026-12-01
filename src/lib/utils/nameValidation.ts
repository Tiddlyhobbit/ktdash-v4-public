import { englishDataset, englishRecommendedTransformers, RegExpMatcher } from 'obscenity'

/*
  Shared validation for user-chosen names that other people can see
  (usernames, roster names, operative names).

  Profanity matching uses the `obscenity` package, which also catches common
  disguises such as leetspeak ("sh1t") while avoiding false positives on
  innocent words (e.g. "Scunthorpe", "Assassin", "Cockatrice").
*/
const profanityMatcher = new RegExpMatcher({
  ...englishDataset.build(),
  ...englishRecommendedTransformers,
})

export function containsProfanity(text: string): boolean {
  return profanityMatcher.hasMatch(text)
}

export const NAME_LIMITS = {
  userName: { min: 4, max: 32 },
  rosterName: { min: 1, max: 100 },
  opName: { min: 1, max: 100 },
} as const

type NameKind = keyof typeof NAME_LIMITS

const LABELS: Record<NameKind, string> = {
  userName: 'Username',
  rosterName: 'Roster name',
  opName: 'Operative name',
}

// Control characters (including newlines and tabs) have no place in a name
const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F]/

/** Trims and collapses internal whitespace so "  Big   Gun " becomes "Big Gun". */
export function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

export type NameValidationResult =
  | { ok: true, name: string }
  | { ok: false, error: string }

/**
 * Validates a name and returns the normalized value to store, or a
 * user-facing error message explaining why it was rejected.
 */
export function validateName(kind: NameKind, value: unknown): NameValidationResult {
  const label = LABELS[kind]
  const { min, max } = NAME_LIMITS[kind]

  if (typeof value !== 'string') {
    return { ok: false, error: `${label} is required` }
  }

  if (CONTROL_CHARS.test(value)) {
    return { ok: false, error: `${label} contains invalid characters` }
  }

  const name = normalizeName(value)

  if (name.length < min) {
    return { ok: false, error: min > 1 ? `${label} is too short (minimum ${min} characters)` : `${label} is required` }
  }

  if (name.length > max) {
    return { ok: false, error: `${label} is too long (maximum ${max} characters)` }
  }

  if (kind === 'userName' && !/^[a-zA-Z0-9_-]+$/.test(name)) {
    return { ok: false, error: 'Username can only contain letters, numbers, dashes, and underscores' }
  }

  if (containsProfanity(name)) {
    return { ok: false, error: `${label} contains language that isn't allowed` }
  }

  return { ok: true, name }
}
