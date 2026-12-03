
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAppStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      sidebarCollapsed: false,
      mobileSidebarOpen: false,
      commandPaletteOpen: false,
      notificationMenuOpen: false,
      profileMenuOpen: false,
      recentHubs: [],
      favoriteHubs: [],

      setTheme: (theme) =>
        set({
          theme: theme === 'light' ? 'light' : 'dark',
        }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      toggleSidebar: () =>
        set((state) => ({
          sidebarCollapsed: !state.sidebarCollapsed,
        })),

      setMobileSidebarOpen: (open) =>
        set({ mobileSidebarOpen: open }),

      toggleMobileSidebar: () =>
        set((state) => ({
          mobileSidebarOpen: !state.mobileSidebarOpen,
        })),

      setCommandPaletteOpen: (open) =>
        set({
          commandPaletteOpen: open,
          notificationMenuOpen: false,
          profileMenuOpen: false,
        }),

      toggleCommandPalette: () =>
        set((state) => ({
          commandPaletteOpen: !state.commandPaletteOpen,
          notificationMenuOpen: false,
          profileMenuOpen: false,
        })),

      toggleNotificationMenu: () =>
        set((state) => ({
          notificationMenuOpen: !state.notificationMenuOpen,
          profileMenuOpen: false,
          commandPaletteOpen: false,
        })),

      toggleProfileMenu: () =>
        set((state) => ({
          profileMenuOpen: !state.profileMenuOpen,
          notificationMenuOpen: false,
          commandPaletteOpen: false,
        })),

      closeAllOverlays: () =>
        set({
          mobileSidebarOpen: false,
          commandPaletteOpen: false,
          notificationMenuOpen: false,
          profileMenuOpen: false,
        }),

      addRecentHub: (hubId) =>
        set((state) => ({
          recentHubs: [
            hubId,
            ...state.recentHubs.filter(
              (id) => id !== hubId
            ),
          ].slice(0, 8),
        })),

      toggleFavoriteHub: (hubId) =>
        set((state) => ({
          favoriteHubs: state.favoriteHubs.includes(hubId)
            ? state.favoriteHubs.filter(
                (id) => id !== hubId
              )
            : [...state.favoriteHubs, hubId],
        })),
    }),
    {
      name: 'nexora-app-preferences',
      version: 1,

      partialize: (state) => ({
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        recentHubs: state.recentHubs,
        favoriteHubs: state.favoriteHubs,
      }),
    }
  )
)

export default useAppStore
