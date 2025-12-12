import React from 'react'
import { increment, decrement } from './CountSlice'
import { useDispatch, useSelector } from 'react-redux'
const App = () => {
  const {count}=useSelector((state) => state.count)
  const dispatch =useDispatch()
  return (
    <div>
      <h2>App{count}</h2>
      <button onClick={()=> dispatch(increment())}>increment</button>
      <button onClick={()=> dispatch(decrement())}>decrement</button>
    </div>
  )
}

export default App