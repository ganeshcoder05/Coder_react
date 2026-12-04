import React, { Children } from 'react'

function MessageBox({Children }) {
    const isHappy = true;
  return (
    <div>
        MessageBox
      {Children(isHappy)}
    </div>
  )
}

export default MessageBox
