import React from 'react'

function Test(_, ref) {
  return (
    <div>
      <h2 ref={ref}>Test Component</h2>
      <button ref ={ref}>ABCD</button>
    </div>
  )
}

export default React.forwardRef(Test);
