import { getShortOpTypeName } from '@/lib/utils/utils'
import { OpPlain } from '@/types'
import clsx from 'clsx'
import { Modal } from '../ui'

const ORDER_CHOICES = [
  { opOrder: 'concealed', isActivated: false, label: 'Concealed', icon: 'concealedOrange' },
  { opOrder: 'concealed', isActivated: true, label: 'Concealed', icon: 'concealedWhite' },
  { opOrder: 'engaged', isActivated: false, label: 'Engaged', icon: 'engagedOrange' },
  { opOrder: 'engaged', isActivated: true, label: 'Engaged', icon: 'engagedWhite' },
] as const

export type OrderChoice = Pick<typeof ORDER_CHOICES[number], 'opOrder' | 'isActivated'>

export default function OpOrderModal({ op, onSelect, onClose }: {
  op: OpPlain
  onSelect: (choice: OrderChoice) => void
  onClose: () => void
}) {
  return (
    <Modal title={op.opName || getShortOpTypeName(op.opType) || ''} onClose={onClose}>
      <div className="grid grid-cols-4 gap-2">
        {ORDER_CHOICES.map(({ opOrder, isActivated, label, icon }) => (
          <button
            key={icon}
            className={clsx(
              'flex-1 flex-col text-sm py-2 rounded border border-border flex items-center justify-center ghost',
              op.opOrder === opOrder && op.isActivated == isActivated && 'border-main'
            )}
            onClick={() => onSelect({ opOrder, isActivated })}
          >
            <img src={`/icons/${icon}.png`} className="w-8 h-8" loading="lazy" decoding="async" />
            {label}<br/>{isActivated ? 'Activated' : 'Ready'}
          </button>
        ))}
      </div>
    </Modal>
  )
}
