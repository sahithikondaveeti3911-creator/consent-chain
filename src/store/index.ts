import { create } from 'zustand'
import { ConsentRequest, Notification, Permission, Transaction } from '../types'

interface AppState {
  // Auth
  isAuthenticated: boolean
  userAddress: string | null
  userRole: 'user' | 'organization' | null
  setAuthenticated: (value: boolean, address: string, role: 'user' | 'organization') => void
  setLoggedOut: () => void

  // User Data
  userConsents: ConsentRequest[]
  userPermissions: Permission[]
  privacyScore: number
  setUserData: (consents: ConsentRequest[], permissions: Permission[], score: number) => void

  // Transactions
  transactions: Transaction[]
  addTransaction: (tx: Transaction) => void

  // Notifications
  notifications: Notification[]
  addNotification: (notification: Notification) => void
  markNotificationAsRead: (id: string) => void

  // UI State
  isDarkMode: boolean
  toggleDarkMode: () => void
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useAppStore = create<AppState>((set) => ({
  isAuthenticated: false,
  userAddress: null,
  userRole: null,
  setAuthenticated: (value: boolean, address: string, role: 'user' | 'organization') =>
    set({ isAuthenticated: value, userAddress: address, userRole: role }),
  setLoggedOut: () => set({ isAuthenticated: false, userAddress: null, userRole: null }),

  userConsents: [],
  userPermissions: [],
  privacyScore: 85,
  setUserData: (consents: ConsentRequest[], permissions: Permission[], score: number) =>
    set({ userConsents: consents, userPermissions: permissions, privacyScore: score }),

  transactions: [],
  addTransaction: (tx: Transaction) => set((state) => ({ transactions: [tx, ...state.transactions] })),

  notifications: [],
  addNotification: (notification: Notification) => set((state) => ({ notifications: [notification, ...state.notifications] })),
  markNotificationAsRead: (id: string) =>
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),

  isDarkMode: true,
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}))
