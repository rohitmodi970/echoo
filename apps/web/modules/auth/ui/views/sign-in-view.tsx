 "use client"
import React from 'react'
import { SignIn } from '@clerk/nextjs'
export const SignInView = () => {
  return (
    <div>
      <SignIn routing='hash' />
    </div>
  )
}


