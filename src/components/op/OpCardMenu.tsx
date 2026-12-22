import { FiEdit, FiPause, FiPlay, FiTrash } from 'react-icons/fi'
import { CardMenuItem, CardMenuItems, MoveActions } from '../ui/CardMenu'

export default function OpCardMenu({
  isDeployed,
  onEdit,
  onToggleDeploy,
  onDelete,
  moveActions,
}: {
  isDeployed: boolean
  onEdit: () => void
  onToggleDeploy: () => void
  onDelete: () => void
  moveActions?: MoveActions
}) {
  return (
    <CardMenuItems moveActions={moveActions}>
      <CardMenuItem icon={<FiEdit />} label="Edit" onClick={onEdit} />
      <CardMenuItem icon={isDeployed ? <FiPause /> : <FiPlay />} label={isDeployed ? 'Reserve' : 'Deploy'} onClick={onToggleDeploy} />
      <CardMenuItem icon={<FiTrash />} label="Delete" onClick={onDelete} />
    </CardMenuItems>
  )
}
