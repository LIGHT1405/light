import React from 'react'
import { useState } from 'react'

function Toggle() {
    const [IsOpen, setIsOpen] = useState(false)
    const [setCount, setSetCount] = useState(0)


  return (
    <div className=''>
        <button onClick={() => setIsOpen(!IsOpen)}>{IsOpen ? "close text" : "open text"} </button>
        {IsOpen && <b>this is an opened text!</b>}

        <div>
            <h1>count {setCount}</h1>
            <button onClick ={() => setSetCount(setCount + 1)}>Increment</button>
            <button onClick ={() => setSetCount(setCount - 1)}>Decrement</button>
        </div>
    </div>
  )
}

export default Toggle