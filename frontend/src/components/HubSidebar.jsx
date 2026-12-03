
import { NavLink } from 'react-router-dom'
import { Layers, Star, X } from 'lucide-react'

import { hubs } from '../utils/hubConfig'
import useAppStore from '../stores/useAppStore'
import SystemStatus from './SystemStatus'

export default function HubSidebar() {
  const collapsed = useAppStore(
    (state) => state.sidebarCollapsed
  )

  const mobileOpen = useAppStore(
    (state) => state.mobileSidebarOpen
  )

  const setMobileSidebarOpen = useAppStore(
    (state) => state.setMobileSidebarOpen
  )

  const favoriteHubs = useAppStore(
    (state) => state.favoriteHubs
  )

  const favorites = hubs.filter(
    (hub) => favoriteHubs.includes(hub.id)
  )

  const renderHub = (hub) => {
    const HubIcon = hub.icon

    return (
      <NavLink
        key={hub.id}
        to={hub.path}
        className={({ isActive }) =>
          `nexora-nav-link ${isActive ? 'active' : ''}`
        }
        title={hub.name}
        aria-label={hub.name}
        onClick={() => setMobileSidebarOpen(false)}
      >
        <HubIcon
          size={20}
          strokeWidth={1.8}
          className="nexora-nav-icon"
        />

        <span className="nexora-nav-label">
          {hub.name}
        </span>
      </NavLink>
    )
  }

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="nexora-mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={[
          'nexora-sidebar',
          collapsed ? 'collapsed' : '',
          mobileOpen ? 'mobile-open' : '',
        ].join(' ')}
      >
        <div className="nexora-sidebar-mobile-header">
          <strong>NEXORA</strong>

          <button
            type="button"
            className="nexora-icon-button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav
          className="nexora-sidebar-navigation"
          aria-label="Main navigation"
        >
          {favorites.length > 0 && (
            <section className="nexora-nav-section">
              <div className="nexora-nav-heading">
                <Star size={13} />
                <span>FAVORITES</span>
              </div>

              {favorites.map(renderHub)}
            </section>
          )}

          <section className="nexora-nav-section">
            <div className="nexora-nav-heading">
              <Layers size={14} />
              <span>YOUR ECOSYSTEM</span>
            </div>

            {hubs.map(renderHub)}
          </section>
        </nav>

        <div className="nexora-sidebar-footer">
          <SystemStatus compact={collapsed && !mobileOpen} />

          <div className="nexora-sidebar-version">
            NEXORA • v0.0.1
          </div>
        </div>
      </aside>
    </>
  )
}
