import { BrowserRouter, useRoutes } from 'react-router-dom'
import { UserPermissionsProvider } from '@/context/UserPermissionsContext'
import { getRegisteredRoutes } from '@/decorators/routeRegistry'

import '@/pages'

function AppRoutes() {
  return useRoutes(getRegisteredRoutes())
}

function App() {
  return (
    <BrowserRouter>
      <UserPermissionsProvider>
        <AppRoutes />
      </UserPermissionsProvider>
    </BrowserRouter>
  )
}

export default App
