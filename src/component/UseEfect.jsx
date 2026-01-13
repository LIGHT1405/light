import React from 'react'
import { useEffect , useState} from "react";


const UseEfect = () => {
const [count , setCount] = useState(() => { return Number(localStorage.getItem("count") || 0 )})
const [start , setStart] = useState(false)

    useEffect(() => {
    console.log("the component runs")
    localStorage.setItem("count", count)
    },[])


    useEffect(() => {
       if (!start) return;

       const interval = setInterval(() => {
        setCount(prev => prev + 1)
       }, 1000);

       return () => clearInterval(interval)
    }, [start])

  return (
    <div>
      <h1>hello world! {count}</h1>
      <button onClick={() => setCount(count + 1)}>add</button>
      <button onClick={() => setStart(true)}>addcount</button>
    </div>
  )
}

export default UseEfect
