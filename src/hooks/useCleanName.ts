'use client'

import { useCallback } from 'react'

import { useLocalSettings } from '@/hooks/useLocalSettings'
import { censorName } from '@/lib/utils/profanity'

/**
 * Returns a function that masks profanity in user-chosen names (usernames,
 * roster names, operative names) unless the user has turned the filter off
 * in Settings. Filtering is on during server rendering and the first client
 * render, so markup stays in sync; an "off" setting applies after mount.
 */
export function useCleanName() {
  const { settings } = useLocalSettings()
  const filter = settings.filterProfanity

  return useCallback(
    (name: string | null | undefined): string => (filter ? censorName(name ?? '') : (name ?? '')),
    [filter]
  )
}
