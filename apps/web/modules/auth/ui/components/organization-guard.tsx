"use client"
import React, { use } from 'react'
import { useOrganization } from '@clerk/nextjs'
import { AuthLayout } from '../layouts/auth-layouts'
import { OrgSelectionView } from '../views/org-selection-view'
export const OrganizationGuard = ({children}:{children: React.ReactNode}) => {
const {organization} = useOrganization();
if(!organization) {
  return (
    // we were forcing user to create an organization if they don't have one
    <AuthLayout>
        <OrgSelectionView />
    </AuthLayout>
  )
}

  return (
    <div>
      {children}
    </div>
  )
}

