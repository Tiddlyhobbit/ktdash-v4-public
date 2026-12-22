import { getShortOpTypeName } from '@/lib/utils/utils'
import { OpPlain } from '@/types'
import { Button, Modal } from '../ui'

export default function OpWoundsModal({ op, onSelect, onClose }: {
  op: OpPlain
  onSelect: (currWOUNDS: number) => void
  onClose: () => void
}) {
  const values = Array.from({ length: (op.WOUNDS || 0) + 1 }, (_, i) => i)

  return (
    <Modal title={op.opName || getShortOpTypeName(op.opType) || ''} onClose={onClose}>
      <div className="grid grid-cols-6 gap-2">
        {values.map(i => (
          <Button
            key={i}
            variant={op.currWOUNDS === i ? 'highlighted' : 'ghost'}
            className="flex-1 py-2 rounded text-xl flex items-center justify-center stat"
            onClick={() => onSelect(i)}
          >
            <span className="stat">{i}</span>
          </Button>
        ))}
      </div>
    </Modal>
  )
}
