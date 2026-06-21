import { useContext } from 'react'
import { DirectorContext } from './DirectorContext'

export function useDirector() {
  const ctx = useContext(DirectorContext)
  if (!ctx) {
    throw new Error('useDirector must be used within a DirectorProvider')
  }
  return ctx
}
