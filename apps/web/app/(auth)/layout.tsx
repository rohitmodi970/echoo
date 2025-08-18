import React from 'react'

const layout = ({children}:{children: React.ReactNode}) => {
  return (
    <div className="flex min-h-screen h-full flex-col items-center justify-center">
      {children}
    </div>
  )
}

export default layout
