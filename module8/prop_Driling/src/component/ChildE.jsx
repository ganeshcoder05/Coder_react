import React from 'react';

import { contextMain } from '../context';

function ChildE() {
  return (
    <div>
      <h1>Child E</h1>
      <contextMain.Consumer>
        {value =>(
          <div>
            <h3>Coming directly from App.jsx</h3>
            {value}
          </div>
        )}
      </contextMain.Consumer>
    </div>
  )
}

export default ChildE
