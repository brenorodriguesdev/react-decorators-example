import React from 'react'
import { Link } from 'react-router-dom'
import { useUserPermissions } from '@/context/UserPermissionsContext'
import { PERMISSIONS } from '@/context/permissions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Route } from '@/decorators/Route'
import { RequirePermission } from '@/decorators/RequirePermission'

function HomePageContent() {
  const { user, logout } = useUserPermissions()

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <Button variant="outline" onClick={logout} asChild>
            <Link to="/login">Sair</Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Olá, {user?.name}</CardTitle>
            <CardDescription>
              Você está na área restrita. Suas permissões:{' '}
              {user?.permissions?.join(', ')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3 flex-wrap">
              <Button asChild>
                <Link to="/">Início</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/admin">Área Admin (requer admin:access)</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

@Route('/')
@RequirePermission(PERMISSIONS.DASHBOARD_VIEW)
export class HomePage extends React.Component {
  render() {
    return <HomePageContent />
  }
}
