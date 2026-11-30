/*
  Tracks which roster (if any) has a game in progress.
  Kept in localStorage alongside the Crit/Tac/Kill op selections it locks,
  since those selections are also device-local.
*/
const GAME_IN_PROGRESS_KEY = 'gameInProgressRosterId'

export function getGameInProgressRosterId(): string {
  try {
    return localStorage.getItem(GAME_IN_PROGRESS_KEY) || ''
  } catch {
    return ''
  }
}

export function setGameInProgressRosterId(rosterId: string) {
  try {
    if (rosterId) {
      localStorage.setItem(GAME_IN_PROGRESS_KEY, rosterId)
    } else {
      localStorage.removeItem(GAME_IN_PROGRESS_KEY)
    }
  } catch {
    // Storage unavailable (private mode, blocked site data) - nothing to persist
  }
}
