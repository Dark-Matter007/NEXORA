
import { Moon, Sun } from 'lucide-react'
import useAppStore from '../stores/useAppStore'

export default function ThemeToggle() {
  const theme = useAppStore(
    (state) => state.theme
  )

  const toggleTheme = useAppStore(
    (state) => state.toggleTheme
  )

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="nexora-icon-button"
      onClick={toggleTheme}
      title={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      aria-label={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
    >
      {isDark ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}
    </button>
  )
}
