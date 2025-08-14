import React from 'react'
import {increment,decrement,reset} from "../../redux/slices/counterSlice"
import { useDispatch, useSelector } from 'react-redux'
function ReduxExample() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch();
  return (
    <div>
      <h1>redux example</h1>
      <h1>count is: {count}</h1>
      <button onClick={() => dispatch(increment())}> increment</button>
      <button onClick={() => dispatch(decrement())}> increment</button>
      <button onClick={() => dispatch(reset())}> increment</button>
    </div>
  )
}

export default ReduxExample
