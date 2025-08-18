"use client"
import { useQuery } from "convex/react"
import { api } from "@workspace/backend/_generated/api"
export default function Page() {
  const users = useQuery(api.users.getMany)
  return (
    <div className="flex items-center justify-center min-h-svh">
      <p>apps/widget</p>
      <div className="flex flex-col items-start w-full max-w-md p-4 space-y-2">
        {JSON.stringify(users, null, 2)}
      </div>
    </div>
  )
}
