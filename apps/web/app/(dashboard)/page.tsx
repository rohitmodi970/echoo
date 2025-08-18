"use client"


import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"
import { useMutation, useQuery } from "convex/react"
import { api } from "@workspace/backend/_generated/api"
import { Button } from "@workspace/ui/components/button"
export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUser = useMutation(api.users.add)
  return (
    <>
    <div className="flex items-center justify-center min-h-svh flex-col">
      <p>apps/web</p>
      <UserButton />
      <OrganizationSwitcher hidePersonal={true} />
      {/*  it means that the user will only see their organization and not personal accounts and Organization Switcher will do
      to switch between organizations.
      */}
      <Button onClick={() => addUser()}>
        Add User
      </Button>
      <div className="flex flex-col items-start w-full max-w-md p-4 space-y-2">
        {JSON.stringify(users, null, 2)}
      </div>
    </div>
    </>
    
  )
}


//now we can remove the authentication logic from the page component beacuse <AuthGuard> is handling it

//when you develop yourself you have to put things inside dashboard to ensure clerk and convex are working together on protecting your app