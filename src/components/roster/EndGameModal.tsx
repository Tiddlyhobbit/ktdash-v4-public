'use client'

import { Button, Modal } from '@/components/ui'
import { RosterPlain } from '@/types'
import { useState } from 'react'

type EndGameModalProps = {
  roster: RosterPlain
  // True when the game in progress was started from a different roster
  isOtherRoster: boolean
  onClose: () => void
  // Reset the roster's trackers and end the game
  onConfirm: () => Promise<void>
  // End the game without resetting anything
  onAbandon: () => void
}

const PRIMARY_OP_LABELS: Record<string, string> = {
  crit: 'CritOp',
  tac: 'TacOp',
  kill: 'KillOp',
}

export default function EndGameModal({ roster, isOtherRoster, onClose, onConfirm, onAbandon }: EndGameModalProps) {
  const [saving, setSaving] = useState(false)

  // Op selections are stored by RosterOps in localStorage; read them once when the modal opens
  const [ops] = useState(() => {
    const read = (key: string) => {
      try {
        return localStorage.getItem(key) || ''
      } catch {
        return ''
      }
    }
    return {
      critOp: read('selectedCritOpTitle'),
      tacOp: read('selectedTacOpTitle'),
      startingEnemyOps: read('startingEnemyOps'),
      primaryOp: read('primaryOp'),
    }
  })

  if (isOtherRoster) {
    return (
      <Modal
        title="Game In Progress"
        onClose={onClose}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onClose}>
              <h6>Cancel</h6>
            </Button>
            <Button onClick={onAbandon}>
              <h6>Stop Tracking It</h6>
            </Button>
          </div>
        }
      >
        <p>
          A game was started from another roster, so op selections are locked.<br />
          End it from that roster to verify scoring and reset it, or stop tracking it here
          to unlock op selections without resetting anything.
        </p>
      </Modal>
    )
  }

  const killOpLabel =
    Number(ops.startingEnemyOps) >= 5 ? `vs ${ops.startingEnemyOps} enemy operatives` : ''

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Turning Point', value: String(roster.turn) },
    { label: 'VP', value: String(roster.VP) },
    { label: 'CP', value: String(roster.CP) },
    { label: 'CritOp', value: ops.critOp },
    { label: 'TacOp', value: ops.tacOp },
    { label: 'KillOp', value: killOpLabel },
    { label: 'Primary Op', value: PRIMARY_OP_LABELS[ops.primaryOp] ?? '' },
  ]

  return (
    <Modal
      title="End Game"
      onClose={onClose}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="ghost" onClick={onAbandon} disabled={saving}>
            <h6>Abandon (No Reset)</h6>
          </Button>
          <Button variant="ghost" onClick={onClose} disabled={saving}>
            <h6>Keep Playing</h6>
          </Button>
          <Button
            disabled={saving}
            onClick={async () => {
              setSaving(true)
              try {
                await onConfirm()
              } finally {
                setSaving(false)
              }
            }}
          >
            <h6>Confirm &amp; Reset</h6>
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <p>Check the final scoring before confirming:</p>
        <table className="w-full">
          <tbody>
            {rows.map(({ label, value }) => (
              <tr key={label} className="border-b border-border">
                <th className="text-left py-1 pr-4 text-main">{label}</th>
                <td className="py-1">{value || <span className="text-muted-foreground">Not selected</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-muted-foreground">
          Confirming will set Turning Point to 1, VP to 0 and CP to 3, restore all operatives' wounds,
          clear activation and selected ploys, and unlock op selections. Your chosen ops are kept.
        </p>
      </div>
    </Modal>
  )
}
