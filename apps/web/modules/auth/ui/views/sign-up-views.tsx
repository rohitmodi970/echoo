import React from 'react'
import { SignUp } from '@clerk/nextjs'
export const SignUpView = () => {
  return (
    <div>
        {/* by changing the routing prop to 'hash', we ensure that the sign-up form uses hash-based routing, why is this important? because it allows for better handling of deep links and browser history */}
      <SignUp routing='hash'/>
    </div>
  )
}

