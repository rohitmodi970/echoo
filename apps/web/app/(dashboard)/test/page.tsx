import React from 'react'

const page = () => {
  return (
    //even if we dont use the middleware or disable it it should be protected
    <div>
      Only auth and org can see me 
    </div>
  )
}

export default page
