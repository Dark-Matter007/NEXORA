
import {
  Search,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import BrandLogo from './BrandLogo'
import ThemeToggle from './ThemeToggle'
import NotificationMenu from './NotificationMenu'
import ProfileMenu from './ProfileMenu'
import useAppStore from '../stores/useAppStore'

export default function GlobalHeader() {
  const collapsed = useAppStore(
    (state) => state.sidebarCollapsed
  )

  const toggleSidebar = useAppStore(
    (state) => state.toggleSidebar
  )

  const toggleMobileSidebar = useAppStore(
    (state) => state.toggleMobileSidebar
  )

  const setCommandPaletteOpen = useAppStore(
    (state) => state.setCommandPaletteOpen
  )

  return (
    <header className="nexora-header">
      <div className="nexora-header-left">
        <button
          type="button"
          className="nexora-icon-button mobile-menu-button"
          onClick={toggleMobileSidebar}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <BrandLogo />

        <button
          type="button"
          className="nexora-icon-button desktop-sidebar-toggle"
          onClick={toggleSidebar}
          aria-label={
            collapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
        >
          {collapsed
            ? <PanelLeftOpen size={20} />
            : <PanelLeftClose size={20} />
          }
        </button>
      </div>

      <div className="nexora-header-center">
        <button
          type="button"
          className="nexora-search-trigger"
          onClick={() => setCommandPaletteOpen(true)}
          aria-label="Search NEXORA"
        >
          <Search size={19} />

          <span>Search your digital world...</span>

          <kbd>Ctrl K</kbd>
        </button>
      </div>

      <div className="nexora-header-right">
        <ThemeToggle />

        <NotificationMenu />

        <span className="nexora-header-divider" />

        <ProfileMenu />
      </div>
    </header>
  )
}
