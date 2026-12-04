import React from 'react';

import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { increment } from '../redux/featchers/counterSlice';

function CompD() {
    const count = useSelector(state=>state.counter.value);
    // const auth = useSelector(state=> state.auth.isLoggedIn);
    const dispatch = useDispatch();

    return (
    <div>
      {count}
      <button onClick={()=>dispatch(increment())}>increment</button>

      {/* {auth} */}
    </div>
  )
}

export default CompD;
