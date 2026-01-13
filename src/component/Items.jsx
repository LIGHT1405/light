import React from 'react'
import { useState } from 'react'

function Items() {
const chips = ["pretzels", "cripsy seaweed", "granola bar"]
const [picked, setpicked] = useState('')


  return (
    <div style={Styles.box}>
        <h2>what's your travel chips</h2>
        {chips.map((chips) =>)}


    </div>
  )
}

export default Items