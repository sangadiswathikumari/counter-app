import React, { useState } from 'react'
import './CounterApp.css'
const CounterApp = () => {
    const [count, setCount] = useState(0)
  return (
    <div>
    <div className="counter_container">
        <h1>Counter APP</h1>
        <div className="count_display">{count}</div>

        {/* buttons */}
        <div className="button-group">
            <button onClick={()=> setCount(count - 1)} className='btn decrement'>-</button>
            <button onClick={()=> setCount(0)} className='btn reset' >Reset</button>
            <button onClick={()=> setCount(count + 1) } className='btn icrement' >+</button>

        </div>
        </div> 
        </div>
  )
}

export default CounterApp