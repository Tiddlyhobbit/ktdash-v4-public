import { GAME } from '@/lib/config/game_config'
import { showInfoModal } from '@/lib/utils/showInfoModal'
import { RosterPlain } from '@/types'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { QRCodeSVG } from 'qrcode.react'
import { FiCopy, FiEdit, FiHelpCircle, FiPrinter, FiShare2, FiTrash } from 'react-icons/fi'
import { toast } from 'sonner'
import Button from '../ui/Button'
import { CardMenuItem, CardMenuItems, MoveActions } from '../ui/CardMenu'

export default function RosterCardMenu({
  roster,
  isOwner,
  onEdit,
  onDelete,
  moveActions,
  onPrint,
  onHelp,
}: {
  roster: RosterPlain
  isOwner: boolean
  onEdit?: () => void
  onDelete?: () => void
  moveActions?: MoveActions
  onPrint?: () => void
  onHelp?: () => void
}) {

  const router = useRouter()
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: roster.rosterName || roster.killteam?.killteamName,
        text: roster.description || `A ${roster.killteam?.killteamName} by ${roster.user?.userName}`,
        url: `/rosters/${roster.rosterId}`,
      })
    } catch (err) {
      console.error('Share failed:', err)
    }
  }

  const onClone = async () => {
    toast.info('Cloning...')
    try {
      const res = await fetch(`/api/rosters/${roster.rosterId}/clone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      if (!res.ok) throw new Error('Failed to create roster')

      const newRosterId = (await res.json()).rosterId
      toast.success('Roster cloned, redirecting...')
      setTimeout(() => router.push(`/rosters/${newRosterId}`), 500)
    } catch (err) {
      console.error(err)
      toast.error('Failed to clone Roster')
    }
  }

  const onShare = () => {
    if (canShare) handleNativeShare()
    showInfoModal({
      title: `Share - ${roster.rosterName}`,
      body:
        <div className="flex flex-col items-start gap-2">
          {canShare && (
            <Button onClick={handleNativeShare} className="flex">
              <FiShare2 /> Share
            </Button>
          )}
          <strong>RosterID:</strong> <pre className="text-2xl">{roster.rosterId}</pre>
          <br />
          <strong>Roster Link:</strong>{' '}
          <Link href={`/rosters/${roster.rosterId}`}>{GAME.ROOT_URL}/rosters/{roster.rosterId}</Link>
          <br /><br />
          <div className="mx-auto flex justify-center">
            <div className="p-4 bg-white rounded">
              <QRCodeSVG value={`${GAME.ROOT_URL}/rosters/${roster.rosterId}`} size={128} />
            </div>
          </div>
        </div>
    })
  }

  return (
    <CardMenuItems moveActions={isOwner ? moveActions : undefined}>
      {isOwner && onEdit && <CardMenuItem icon={<FiEdit />} label="Edit" onClick={onEdit} />}
      <CardMenuItem icon={<FiCopy />} label="Clone" onClick={onClone} />
      <CardMenuItem icon={<FiShare2 />} label="Share" onClick={onShare} />
      {onPrint && <CardMenuItem icon={<FiPrinter />} label="Print" onClick={onPrint} />}
      {isOwner && onDelete && <CardMenuItem icon={<FiTrash />} label="Delete" onClick={onDelete} />}
      {onHelp && <CardMenuItem icon={<FiHelpCircle />} label="Help" onClick={onHelp} />}
    </CardMenuItems>
  )
}
