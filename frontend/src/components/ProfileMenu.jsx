
import {
  UserRound,
  ChevronDown,
  Sun,
  Moon,
  Info,
  ShieldCheck,
} from 'lucide-react'

import useAppStore from '../stores/useAppStore'

export default function ProfileMenu() {
  const open = useAppStore(
    (state) => state.profileMenuOpen
  )

  const toggle = useAppStore(
    (state) => state.toggleProfileMenu
  )

  const theme = useAppStore(
    (state) => state.theme
  )

  const toggleTheme = useAppStore(
    (state) => state.toggleTheme
  )

  return (
    <div className="nexora-menu-wrapper">
      <button
        type="button"
        className="nexora-profile-trigger"
        onClick={toggle}
        aria-label="Account menu"
        aria-expanded={open}
      >
        <span className="nexora-avatar">
          <UserRound size={19} />
        </span>

        <span className="nexora-profile-trigger-text">
          <strong>Guest</strong>
          <small>Local workspace</small>
        </span>

        <ChevronDown size={15} />
      </button>

      {open && (
        <section
          className="nexora-dropdown profile-dropdown"
          aria-label="Account menu"
        >
          <div className="nexora-profile-summary">
            <div className="nexora-avatar large">
              <UserRound size={26} />
            </div>

            <div>
              <h3>Guest account</h3>
              <p>Welcome to NEXORA</p>
            </div>
          </div>

          <div className="nexora-dropdown-divider" />

          <button
            type="button"
            className="nexora-menu-item"
            onClick={toggleTheme}
          >
            {theme === 'dark'
              ? <Sun size={18} />
              : <Moon size={18} />
            }

            <span>
              {theme === 'dark'
                ? 'Switch to light mode'
                : 'Switch to dark mode'}
            </span>
          </button>

          <div className="nexora-menu-item">
            <ShieldCheck size={18} />
            <span>Authentication coming soon</span>
          </div>

          <div className="nexora-dropdown-divider" />

          <div className="nexora-menu-item">
            <Info size={18} />
            <span>NEXORA v0.0.1</span>
          </div>
        </section>
      )}
    </div>
  )
}
