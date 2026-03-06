import React from 'react'
import type { ComponentClass } from 'react'
import type { Permission } from '@/context/permissions'
import { registerRoute, REQUIRED_PERMISSION_KEY } from './routeRegistry'
import { RequirePermissionGuard } from './RequirePermissionGuard'

export function Route(path: string) {
  return function <P extends object>(Target: ComponentClass<P>): void {
    const permission = (Target as unknown as Record<string, unknown>)[REQUIRED_PERMISSION_KEY] as Permission | undefined
    const inner = React.createElement(Target)
    const element = permission
      ? React.createElement(RequirePermissionGuard, {
          permission,
          children: inner,
        })
      : inner
    registerRoute({ path, element })
    // não retorna nada: o decorator mantém a classe original
  }
}
