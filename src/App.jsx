import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState(0)

  const increment = () => setCount(prev => prev + 1)
  const decrement = () => setCount(prev => prev-1)

  return (
    <div className='App'>
      <div className='counter-card'>
        <p className='label'>React Counter</p>
        <div className='count-display'>{count}</div>
        <div className='button-row'>
          <button className='btn increase' onClick={increment}>Increase</button>
          <button className='btn decrease' onClick={decrement}>Decrease</button>
        </div>
      </div>
    </div>
  )
}

export default App
