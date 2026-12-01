import { englishDataset, englishRecommendedTransformers, RegExpMatcher } from 'obscenity'

/*
  Profanity matching uses the `obscenity` package, which also catches common
  disguises such as leetspeak ("sh1t") while avoiding false positives on
  innocent words (e.g. "Scunthorpe", "Assassin", "Cockatrice").

  Used both to reject new names (see nameValidation.ts) and to mask existing
  names when they're displayed (see useCleanName / CleanName).
*/
const matcher = new RegExpMatcher({
  ...englishDataset.build(),
  ...englishRecommendedTransformers,
})

export function containsProfanity(text: string): boolean {
  return matcher.hasMatch(text)
}

const isWordChar = (ch: string | undefined) => !!ch && /[\p{L}\p{N}_]/u.test(ch)

/**
 * Replaces each word containing profanity with "***", so "Shit Squad" becomes
 * "*** Squad" and "Captain Dickhead" becomes "Captain ***" (not "***head").
 */
export function censorName(text: string): string
export function censorName(text: string | null | undefined): string | null | undefined
export function censorName(text: string | null | undefined): string | null | undefined {
  if (!text) return text
  const matches = matcher.getAllMatches(text, true)
  if (!matches.length) return text

  // Widen each match to the whole word(s) it touches, merging overlaps
  const spans: [number, number][] = []
  for (const { startIndex, endIndex } of matches) {
    let start = startIndex
    let end = endIndex + 1 // endIndex is inclusive
    while (isWordChar(text[start - 1])) start--
    while (isWordChar(text[end])) end++
    const last = spans[spans.length - 1]
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else spans.push([start, end])
  }

  let result = ''
  let pos = 0
  for (const [start, end] of spans) {
    result += text.slice(pos, start) + '***'
    pos = end
  }
  return result + text.slice(pos)
}
