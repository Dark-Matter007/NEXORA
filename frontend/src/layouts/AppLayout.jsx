import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import GlobalHeader from '../components/GlobalHeader'
import HubSidebar from '../components/HubSidebar'
import CommandPalette from '../components/CommandPalette'
import useAppStore from '../stores/useAppStore'
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts'
import { getHubByPath } from '../utils/hubConfig'

export default function AppLayout() {
  const location = useLocation()
  const theme = useAppStore(s => s.theme)
  const collapsed = useAppStore(s => s.sidebarCollapsed)
  const addRecentHub = useAppStore(s => s.addRecentHub)
  const closeAllOverlays = useAppStore(s => s.closeAllOverlays)
  const setTheme = useAppStore(s => s.setTheme)
  useKeyboardShortcuts()
  useEffect(() => {
    if (!localStorage.getItem('nexora-editorial-v1')) {
      setTheme('light')
      localStorage.setItem('nexora-editorial-v1', '1')
    }
  }, [setTheme])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])
  useEffect(() => {
    const hub = getHubByPath(location.pathname)
    if (hub) addRecentHub(hub.id)
    document.title = hub ? `${hub.name} | NEXORA` : 'NEXORA | Your Digital World'
    closeAllOverlays()
  }, [location.pathname, addRecentHub, closeAllOverlays])
  const editorial = location.pathname === '/workspace' || location.pathname === '/workspace/'
  return (
    <div className={`nexora-app ${editorial ? 'editorial-app' : ''} ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <a href="#main-content" className="nexora-skip-link">Skip to main content</a>
      {editorial ? <main id="main-content" tabIndex={-1}><Outlet /></main> : <>
        <GlobalHeader />
        <div className="nexora-app-body"><HubSidebar /><main id="main-content" className="nexora-main" tabIndex={-1}><div className="nexora-content"><Outlet /></div></main></div>
      </>}
      <CommandPalette />
    </div>
  )
}
