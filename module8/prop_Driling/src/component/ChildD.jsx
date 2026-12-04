import React from 'react'

function ChildD() {
  return (
    <div>
      <h1>Child C</h1>
      <ChildD/>
    </div>
  )
}

export default ChildD
