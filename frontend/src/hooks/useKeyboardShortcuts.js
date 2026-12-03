
import { useEffect } from 'react'
import useAppStore from '../stores/useAppStore'

export default function useKeyboardShortcuts() {
  const toggleCommandPalette = useAppStore(
    (state) => state.toggleCommandPalette
  )

  const closeAllOverlays = useAppStore(
    (state) => state.closeAllOverlays
  )

  const toggleSidebar = useAppStore(
    (state) => state.toggleSidebar
  )

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase()
      const modifier = event.ctrlKey || event.metaKey

      if (event.repeat) return

      if (modifier && key === 'k') {
        event.preventDefault()
        toggleCommandPalette()
        return
      }

      if (modifier && event.shiftKey && key === 'b') {
        event.preventDefault()
        toggleSidebar()
        return
      }

      if (event.key === 'Escape') {
        closeAllOverlays()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [
    toggleCommandPalette,
    closeAllOverlays,
    toggleSidebar,
  ])
}
