export function getOpPortraitUrl(opId: string): string {
  return `/api/ops/${opId}/portrait`
}

export function getRosterPortraitUrl(rosterId: string): string {
  return `/api/rosters/${rosterId}/portrait`
}

export function getKillteamPortraitUrl(killteamId: string): string {
  return `/api/killteams/${killteamId}/portrait`
}

export function getKillteamPortraitThumbUrl(killteamId: string): string {
  const base = getKillteamPortraitUrl(killteamId)
  return `${base}?thumb=1`
}

// Thumbnail for a killteam card - homebrew teams have an uploaded portrait, others a static image
export function getKillteamCardImageUrl(killteam: { killteamId: string, isHomebrew?: boolean, userId?: string | null }): string {
  return killteam.isHomebrew && killteam.userId
    ? getKillteamPortraitThumbUrl(killteam.killteamId)
    : `/img/killteams/${killteam.killteamId}_thumb.webp`
}

// Image for a roster card - the roster's own portrait if it has one, otherwise its killteam's
export function getRosterCardImageUrl(roster: {
  rosterId: string
  killteamId: string
  hasCustomPortrait?: boolean
  portraitUpdatedAt?: Date | string | number | null
  killteam?: { isHomebrew?: boolean, userId?: string | null } | null
}): string {
  return roster.hasCustomPortrait
    ? `${getRosterPortraitUrl(roster.rosterId)}?v=${toEpochMs(roster.portraitUpdatedAt)}`
    : getKillteamCardImageUrl({ killteamId: roster.killteamId, isHomebrew: roster.killteam?.isHomebrew, userId: roster.killteam?.userId })
}

export function toEpochMs(d?: Date | string | number | null) {
  if (!d) return undefined
  if (d instanceof Date) return d.getTime()
  if (typeof d === 'number') return d
  const t = Date.parse(d) // string
  return Number.isFinite(t) ? t : (new Date()).getTime()
}
