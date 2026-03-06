import type { ReactNode } from 'react'

export const REQUIRED_PERMISSION_KEY = '__requiredPermission'

export interface RouteEntry {
  path: string
  element: ReactNode
}

const registry: RouteEntry[] = []

export function registerRoute(entry: RouteEntry): void {
  registry.push(entry)
}

export function getRegisteredRoutes(): RouteEntry[] {
  return [...registry]
}
