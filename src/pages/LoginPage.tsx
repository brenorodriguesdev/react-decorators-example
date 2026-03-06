import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserPermissions } from '@/context/UserPermissionsContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Route } from '@/decorators/Route'

function LoginPageContent() {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useUserPermissions()

  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true })
  }, [isAuthenticated, navigate])

  const handleLogin = (userKey: string) => {
    login(userKey)
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Entrar</CardTitle>
          <CardDescription>
            Escolha um usuário mockado para testar permissões
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            className="w-full"
            variant="outline"
            onClick={() => handleLogin('basic')}
          >
            Usuário Básico
          </Button>
          <p className="text-xs text-muted-foreground px-1">
            Permissões: dashboard:view
          </p>
          <Button className="w-full" onClick={() => handleLogin('master')}>
            Admin Master
          </Button>
          <p className="text-xs text-muted-foreground px-1">
            Permissões: dashboard:view, admin:access, reports:view
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

@Route('/login')
export class LoginPage extends React.Component {
  render() {
    return <LoginPageContent />
  }
}
