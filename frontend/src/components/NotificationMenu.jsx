
import { Bell, BellOff, X } from 'lucide-react'
import useAppStore from '../stores/useAppStore'

export default function NotificationMenu() {
  const open = useAppStore(
    (state) => state.notificationMenuOpen
  )

  const toggle = useAppStore(
    (state) => state.toggleNotificationMenu
  )

  return (
    <div className="nexora-menu-wrapper">
      <button
        type="button"
        className={`nexora-icon-button ${open ? 'active' : ''}`}
        onClick={toggle}
        aria-label="Notifications"
        aria-expanded={open}
        title="Notifications"
      >
        <Bell size={20} />
      </button>

      {open && (
        <section
          className="nexora-dropdown notification-dropdown"
          aria-label="Notifications"
        >
          <div className="nexora-dropdown-header">
            <div>
              <h3>Notifications</h3>
              <p>Stay updated with your world.</p>
            </div>

            <button
              type="button"
              className="nexora-icon-button"
              onClick={toggle}
              aria-label="Close notifications"
            >
              <X size={18} />
            </button>
          </div>

          <div className="nexora-empty-state">
            <div className="nexora-empty-icon">
              <BellOff size={30} />
            </div>

            <h4>No notifications yet</h4>

            <p>
              Your notifications will appear here
              when the notification service is enabled.
            </p>
          </div>
        </section>
      )}
    </div>
  )
}
