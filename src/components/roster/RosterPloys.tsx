'use client'

import Markdown from '@/components/ui/Markdown'
import { KillteamPlain, RosterPlain } from '@/types'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Checkbox } from '../ui'

type RosterPloysProps = {
  killteam?: KillteamPlain | null
  roster?: RosterPlain | null
  isOwner: Boolean
  onRosterUpdate?: (updatedRoster: RosterPlain) => void
  isActive?: boolean
}

export default function RosterPloys({ killteam, roster, isOwner, onRosterUpdate, isActive = true }: RosterPloysProps) {
  const rosterPloyIds = roster?.ployIds?.split(',').filter(Boolean) ?? [];

  // Sections are re-ordered only when the tab is opened (or the ployIds are cleared for a new turn),
  // so a ploy doesn't jump away as soon as it's ticked.
  const [sortUsedIds, setSortUsedIds] = useState<string[]>(rosterPloyIds)
  useEffect(() => {
    if (isActive) setSortUsedIds(roster?.ployIds?.split(',').filter(Boolean) ?? [])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, roster?.rosterId])
  const ployIdsCleared = !roster?.ployIds
  useEffect(() => {
    if (ployIdsCleared) setSortUsedIds([])
  }, [ployIdsCleared])

  // Sections: active strategy ploys (they last the whole turning point), then firefight ploys
  // (unused first, used ones at the bottom), then the strategy ploys not yet activated.
  // Stable sort keeps seq order within each section.
  const isStrategy = (ployType: string) => ployType === 'S'
  const sectionOf = (ploy: { ployId: string, ployType: string }) =>
    isStrategy(ploy.ployType) ? (sortUsedIds.includes(ploy.ployId) ? 0 : 2) : 1
  const sortedPloys = killteam?.ploys
    ? [...killteam.ploys].sort((a, b) =>
      sectionOf(a) - sectionOf(b)
      || (sortUsedIds.includes(a.ployId) ? 1 : 0) - (sortUsedIds.includes(b.ployId) ? 1 : 0))
    : undefined
  const sectionTitles = ['Active Strategy Ploys', 'Firefight Ploys', 'Strategy Ploys']

  const togglePloy = async (ployId: string) => {
    if (!roster) return;

    const isSelected = rosterPloyIds.includes(ployId)
    const newPloyIds = isSelected
      ? rosterPloyIds.filter(id => id !== ployId)
      : [...rosterPloyIds, ployId]

    const res = await fetch(`/api/rosters/${roster.rosterId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ployIds: newPloyIds.join(',') }),
    })

    if (res.ok) {
      const updated = await res.json()
      onRosterUpdate?.(updated)
    } else {
      toast.error('Failed to update ploy')
    }
  }

  return (
    <div className="max-w-3xl items-center mx-auto">
      {sortedPloys?.map((ploy, idx) => {

        const section = sectionOf(ploy)
        const showHeading = idx === 0 || section !== sectionOf(sortedPloys[idx - 1])
        // Only firefight ploys are spent once used; ticked strategy ploys stay fully visible
        const isUsed = rosterPloyIds.includes(ploy.ployId) && !isStrategy(ploy.ployType)

        return (
          <div key={ploy.ployId}
            onClick={(e) => { if ((e.target as HTMLElement).tagName === 'INPUT') return; togglePloy(ploy.ployId) }}>
            {showHeading && (
              <h4 className="text-main text-center my-4">
                {sectionTitles[section]}
              </h4>
            )}

            <div className={clsx('transition-opacity', isUsed && 'opacity-50')}>
              <h6 className="text-main">
                {isOwner && (
                  <Checkbox
                    className="mr-2"
                    checked={rosterPloyIds.includes(ploy.ployId)}
                    onChange={() => togglePloy(ploy.ployId)}
                    aria-label={ploy.ployName}
                  />
                )}
                {ploy.ployType == 'S' ? 'Strategy' : 'Firefight'}: {ploy.ployName}
              </h6>
              <Markdown>{ploy.description}</Markdown>
            </div>
            <hr className="mx-12 my-2" />
          </div>
        )
      })}
    </div>
  )
}
