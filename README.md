# App React (TypeScript)

App com React, Vite, TypeScript, shadcn/ui e decorators **@Route** e **@RequirePermission** aplicados direto nos componentes de página.

## Decorators no componente

Cada página é uma **classe** com os decorators no próprio componente:

- **@Route(path)** — declara o path da rota (ex.: `@Route('/admin')`).
- **@RequirePermission(permission)** — exige a permissão para acessar a rota; se não tiver, mostra "Não autorizado". (Opcional: páginas públicas como Login não usam.)

Exemplo:

```tsx
// src/pages/AdminPage.tsx
import { Route } from '@/decorators/Route'
import { RequirePermission } from '@/decorators/RequirePermission'
import { PERMISSIONS } from '@/context/UserPermissionsContext'

@Route('/admin')
@RequirePermission(PERMISSIONS.ADMIN_ACCESS)
export class AdminPage extends React.Component {
  render() {
    return ( ... )
  }
}
```

Não existe mais `routes.jsx` nem `AppRouter`: as rotas vêm do **registry** preenchido quando os decorators rodam. O `@Route` já registra o elemento pronto (com `RequirePermissionGuard` quando há `@RequirePermission`). O App só importa `@/pages` e usa `useRoutes(getRegisteredRoutes())`.

## Testar permissões

1. Na tela de login, escolha **Usuário Básico** ou **Admin Master**.
2. **Usuário Básico**: só tem `dashboard:view`. Em **Área Admin** verá "Não autorizado".
3. **Admin Master**: acessa a Área Admin normalmente.

## Como rodar

1. Instale as dependências (se precisar, corrija permissões do npm: `sudo chown -R $(whoami) ~/.npm`):
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra no navegador o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build para produção
- `npm run preview` — preview do build
