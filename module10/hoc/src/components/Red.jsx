import React from 'react'

function red(color,children) {
    console.log(children);
    
  return (
    <span style={{color: `${color!== undefined ? color: "red"}`}}>
        {children}
    </span>
  )
}

export default red
