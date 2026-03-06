import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useUserPermissions } from '@/context/UserPermissionsContext'
import type { Permission } from '@/context/permissions'

interface RequirePermissionGuardProps {
  permission: Permission
  children: ReactNode
}

export function RequirePermissionGuard({ permission, children }: RequirePermissionGuardProps) {
  const { hasPermission, isAuthenticated } = useUserPermissions()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!hasPermission(permission)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="text-6xl">🔒</div>
          <h1 className="text-2xl font-semibold text-foreground">
            Não autorizado
          </h1>
          <p className="text-muted-foreground">
            Você não tem permissão para acessar esta página.
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
