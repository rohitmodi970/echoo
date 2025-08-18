 "use client"
import React, { Children } from 'react'
import { Authenticated, AuthLoading, Unauthenticated } from 'convex/react'
import { SignInView } from '../views/sign-in-view'
import { AuthLayout } from '../layouts/auth-layouts'

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <AuthLoading>
                <AuthLayout>

                    <p>Loading...</p>
                </AuthLayout>
            </AuthLoading>
            <Authenticated>
                <AuthLayout>
                    {children}
                </AuthLayout>
            </Authenticated>
            <Unauthenticated>
                <AuthLayout>
                    <SignInView />
                </AuthLayout>
            </Unauthenticated>
        </div>
    )
}


