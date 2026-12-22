'use client'

import { getRosterCardImageUrl } from '@/lib/utils/imageUrls'
import { RosterPlain } from '@/types'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { FiDownload, FiEye, FiStar } from 'react-icons/fi'
import { KillteamLink, UserLink } from '../shared/Links'
import { CardMenu, MoveActions } from '../ui/CardMenu'
import ConfirmDeleteModal from '../ui/ConfirmDeleteModal'
import ImageCard, { ImageCardTitle } from '../ui/ImageCard'
import RosterCardMenu from './RosterCardMenu'

type RosterCardProps = {
  roster: RosterPlain
  isOwner: boolean
  showUser: boolean
  showKillteam: boolean
  moveActions?: MoveActions
  onDelete?: (rosterId: string) => void
}

export default function RosterCard({
  roster,
  isOwner,
  showUser,
  showKillteam,
  moveActions,
  onDelete
}: RosterCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const router = useRouter()
  const rosterUrl = `/rosters/${roster.rosterId}`

  const deleteRoster = async () => {
    const res = await fetch(`/api/rosters/${roster.rosterId}`, { method: 'DELETE' })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw new Error(body.message || 'Failed to delete roster')
    }
    onDelete?.(roster.rosterId)
  }

  return (
    <>
      <ImageCard href={rosterUrl} imageUrl={getRosterCardImageUrl(roster)}>
        {/* Top row: name + menu */}
        <div className="flex items-start gap-2 min-w-0">
          <div className="flex-1 min-w-0">
            <ImageCardTitle href={rosterUrl}>{roster.rosterName}</ImageCardTitle>
          </div>
          {isOwner && (
            <CardMenu>
              <RosterCardMenu
                roster={roster}
                isOwner={isOwner}
                onEdit={() => router.push(rosterUrl)}
                onDelete={() => setShowDeleteConfirm(true)}
                moveActions={moveActions}
              />
            </CardMenu>
          )}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-sm mt-1">
          {roster.isSpotlight && (
            <div className="flex items-center gap-1" title="Roster is spotlighted">
              <FiStar />
            </div>
          )}
          {roster.viewCount > 0 && (
            <div className="flex items-center gap-1" title="Total Views">
              <FiEye />
              <span>{roster.viewCount.toLocaleString()}</span>
            </div>
          )}
          {roster.importCount > 0 && (
            <div className="flex items-center gap-1" title="Total Imports">
              <FiDownload />
              <span>{roster.importCount.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Killteam + User */}
        <div className="text-sm text-muted break-words leading-snug mt-1">
          {showKillteam && roster.killteam &&
            <KillteamLink
              killteam={roster.killteam}
            />
          }
          {showUser && showKillteam && (
            <span>{' '}by{' '}</span>
          )}
          {showUser && (
            <UserLink userName={roster.user?.userName ?? 'Unknown'} />
          )}
        </div>
      </ImageCard>

      {/* Roster Deletion Modal*/}
      {showDeleteConfirm &&
        <ConfirmDeleteModal
          name={roster.rosterName}
          onConfirm={deleteRoster}
          onClose={() => setShowDeleteConfirm(false)}
        />
      }
    </>
  )
}
