import React from 'react'
import Child3 from './Child3'

function Child2(data) {
  return (
    <div>
      Child2 - {data}
      <Child3/>
    </div>
  )
}

export default Child2
