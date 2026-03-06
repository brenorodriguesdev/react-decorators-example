import type { ReactNode } from 'react'
import { createContext, useContext, useState, useCallback } from 'react'
import type { Permission } from './permissions'
import { MOCK_USERS, type MockUser } from './mockUsers'

interface UserPermissionsContextValue {
  user: MockUser | null
  isAuthenticated: boolean
  login: (userKey: string) => void
  logout: () => void
  hasPermission: (permission: Permission) => boolean
}

const UserPermissionsContext = createContext<UserPermissionsContextValue | null>(null)

export function UserPermissionsProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null)

  const login = useCallback((userKey: string) => {
    const userData = MOCK_USERS[userKey]
    if (userData) setUser(userData)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const hasPermission = useCallback(
    (permission: Permission) => {
      if (!user) return false
      return user.permissions.includes(permission)
    },
    [user]
  )

  const value: UserPermissionsContextValue = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    hasPermission,
  }

  return (
    <UserPermissionsContext.Provider value={value}>
      {children}
    </UserPermissionsContext.Provider>
  )
}

export function useUserPermissions(): UserPermissionsContextValue {
  const ctx = useContext(UserPermissionsContext)
  if (!ctx) {
    throw new Error('useUserPermissions must be used within UserPermissionsProvider')
  }
  return ctx
}
