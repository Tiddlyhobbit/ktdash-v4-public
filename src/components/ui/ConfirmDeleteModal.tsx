'use client'

import { useState } from 'react'
import Button from './Button'
import Modal from './Modal'

// Asks for confirmation, then runs onConfirm. An error thrown by onConfirm is shown in the modal.
export default function ConfirmDeleteModal({
  name,
  onConfirm,
  onClose,
}: {
  name: string
  onConfirm: () => Promise<void>
  onClose: () => void
}) {
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const handleConfirm = async () => {
    setDeleting(true)
    setError('')

    try {
      await onConfirm()
      onClose()
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
      setDeleting(false)
    }
  }

  return (
    <Modal
      title={`Delete ${name}`}
      onClose={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            <h6>Cancel</h6>
          </Button>
          <Button disabled={deleting} onClick={handleConfirm}>
            <h6>{deleting ? 'Deleting...' : 'Delete'}</h6>
          </Button>
        </div>
      }
    >
      <p className="text-sm text-foreground">
        Are you sure you want to delete <strong>{name}</strong>?<br/>
        This cannot be undone.
      </p>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </Modal>
  )
}
