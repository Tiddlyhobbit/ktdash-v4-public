import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import clsx from 'clsx'
import { ReactNode } from 'react'
import { FiChevronDown, FiChevronsDown, FiChevronsUp, FiChevronUp, FiMoreVertical } from 'react-icons/fi'

// Callbacks to reorder a card within its list
export type MoveActions = {
  up: () => void
  first: () => void
  down: () => void
  last: () => void
}

// The "three dots" button at the top right of a card. Children is the menu to open.
export function CardMenu({ children }: { children: ReactNode }) {
  return (
    <Menu as="div" className="relative flex-shrink-0 noprint">
      <MenuButton as="button" className="p-1">
        <FiMoreVertical className="w-5 h-5" />
      </MenuButton>
      {children}
    </Menu>
  )
}

// The menu panel: the card's own actions, plus a column of move actions if provided
export function CardMenuItems({ moveActions, children }: { moveActions?: MoveActions, children: ReactNode }) {
  return (
    <MenuItems anchor="bottom end" className={clsx('noprint m-1 z-50 origin-top-right rounded-md bg-card border border-main focus:outline-none divide-y divide-border', moveActions ? 'w-64' : 'w-32')}>
      <div className={clsx('grid gap-1 p-1', moveActions ? 'grid-cols-2' : 'grid-cols-1')}>
        {moveActions && (
          <div className="flex flex-col space-y-1">
            <CardMenuItem icon={<FiChevronUp />} label="Move Up" onClick={moveActions.up} />
            <CardMenuItem icon={<FiChevronsUp />} label="Move to Top" onClick={moveActions.first} />
            <CardMenuItem icon={<FiChevronDown />} label="Move Down" onClick={moveActions.down} />
            <CardMenuItem icon={<FiChevronsDown />} label="Move to Bottom" onClick={moveActions.last} />
          </div>
        )}
        <div className="flex flex-col space-y-1">
          {children}
        </div>
      </div>
    </MenuItems>
  )
}

export function CardMenuItem({ icon, label, onClick }: { icon: ReactNode, label: string, onClick: () => void }) {
  return (
    <MenuItem>
      {({ focus }) => (
        <button className={clsx('text-left text-sm w-full flex items-center gap-2', focus ? 'text-main' : 'text-foreground')}
          onClick={onClick}
        >
          {icon} {label}
        </button>
      )}
    </MenuItem>
  )
}
