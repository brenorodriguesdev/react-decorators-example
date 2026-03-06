import { PERMISSIONS, type Permission } from './permissions'

export interface MockUser {
  id: string
  name: string
  email: string
  permissions: readonly Permission[]
}

export const MOCK_USERS: Record<string, MockUser> = {
  basic: {
    id: '1',
    name: 'Usuário Básico',
    email: 'basico@teste.com',
    permissions: [PERMISSIONS.DASHBOARD_VIEW],
  },
  master: {
    id: '2',
    name: 'Admin Master',
    email: 'master@teste.com',
    permissions: [
      PERMISSIONS.DASHBOARD_VIEW,
      PERMISSIONS.ADMIN_ACCESS,
      PERMISSIONS.REPORTS_VIEW,
    ],
  },
}

