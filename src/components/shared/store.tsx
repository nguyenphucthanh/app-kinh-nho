import { createStore } from '@tanstack/react-store'
import { useEffect, useState } from 'react'
import type { FC, PropsWithChildren } from 'react'

import { Spinner } from '../ui/spinner'

const STORAGE_KEY = 'app_kinh_nho_state'

// 1. Define your initial/default state
const defaultState = {
  theme: 'system', // system | light | dark
  fontSize: 16, // min 16
  snapping: true, // true | false
}

// 2. Safely parse existing storage (handles SSR / initial load)
const getSavedState = () => {
  if (typeof window === 'undefined') return defaultState
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : defaultState
  } catch {
    return defaultState
  }
}

// 3. Instantiate the TanStack Store
export const store = createStore(defaultState)

// 4. Subscribe to updates to persist them automatically
store.subscribe(() => {
  try {
    const state = store.state
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (err) {
    console.error('Failed to save state to localStorage:', err)
  }
})

export const StoreProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const savedState = getSavedState()
    store.setState(savedState)
    setIsHydrated(true)
  }, [])

  return (
    <div className="relative">
      {!isHydrated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <Spinner />
        </div>
      )}
      {children}
    </div>
  )
}
