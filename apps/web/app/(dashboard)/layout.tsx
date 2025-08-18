import { AuthGuard } from '@/modules/auth/ui/components/auth-guard'
import React from 'react'
import { OrganizationGuard } from '@/modules/auth/ui/components/organization-guard'
const Layout = ({children}:{children:React.ReactNode}) => {
  return (
    //now even if we not protect route from middlewarewe can still protect it from the client side / layout using auth guard because <AuthGuard> will check the user's authentication status before rendering the children components
    <AuthGuard>
      <OrganizationGuard>
        {children}
      </OrganizationGuard>
    </AuthGuard>
  )
}

export default Layout
