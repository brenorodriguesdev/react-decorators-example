import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Route } from '@/decorators/Route'
import { RequirePermission } from '@/decorators/RequirePermission'
import { PERMISSIONS } from '@/context/permissions'

@Route('/admin')
@RequirePermission(PERMISSIONS.ADMIN_ACCESS)
export class AdminPage extends React.Component {
  render() {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <Button variant="outline" asChild>
            <Link to="/">← Voltar ao início</Link>
          </Button>
          <Card>
            <CardHeader>
              <CardTitle>Área Admin</CardTitle>
              <p className="text-sm text-muted-foreground">
                Só usuários com permissão{' '}
                <code className="bg-muted px-1 rounded">admin:access</code> veem
                esta página.
              </p>
            </CardHeader>
            <CardContent>
              <p>Se você está vendo isto, você tem permissão de master.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }
}
