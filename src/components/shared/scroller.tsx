import { cn } from '#/lib/utils'
import { useSelector } from '@tanstack/react-store'
import type { FC, PropsWithChildren } from 'react'

import { store } from './store'

export const Scroller: FC<PropsWithChildren> = ({ children }) => {
  const snapping = useSelector(store, (state) => state.snapping)
  return (
    <div
      className={cn(
        'h-dvh bg-amber-950 snap-y scroll-smooth overflow-x-hidden overflow-y-scroll overscroll-y-contain relative',
        snapping ? 'snap-mandatory' : 'snap-none',
      )}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {children}
    </div>
  )
}
