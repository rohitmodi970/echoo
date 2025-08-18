import React from 'react'
import { OrgSelectionView } from '@/modules/auth/ui/views/org-selection-view'
const page = () => {
  return (
    <div>
      <OrgSelectionView />
    </div>
  )
}

export default page
//what ever the middleware fails users try access dasboard layouts will be protected by <OrganizationGuard> which will not allow it to render the children instead force <OrgSelectView /> but if middleware works as intended it will redirect to the /org-selection bcoz it is the same way for sign in /sign-up