import { REQUIRED_PERMISSION_KEY } from './routeRegistry'
import type { Permission } from '@/context/permissions'

export function RequirePermission(permission: Permission) {
  return function <P extends object>(Target: { new (props: P): object }): void {
    ;(Target as unknown as Record<string, unknown>)[REQUIRED_PERMISSION_KEY] = permission
    // não retorna nada: o decorator apenas anota a classe
  }
}
