"use client"


import { Authenticated,Unauthenticated } from "convex/react"
import { SignInButton,UserButton } from "@clerk/nextjs"
import { useMutation, useQuery } from "convex/react"
import { api } from "@workspace/backend/_generated/api"
import { Button } from "@workspace/ui/components/button"
export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUser = useMutation(api.users.add)
  return (
    <>
    <Authenticated>
    <div className="flex items-center justify-center min-h-svh">
      <p>apps/web</p>
      <UserButton />
      <Button onClick={() => addUser()}>
        Add User
      </Button>
      <div className="flex flex-col items-start w-full max-w-md p-4 space-y-2">
        {JSON.stringify(users, null, 2)}
      </div>
    </div>
   </Authenticated>
    <Unauthenticated>
      <p>Please log in to view this content.</p>
      <SignInButton>Sign In</SignInButton>
    </Unauthenticated>
    </>
    
  )
}
