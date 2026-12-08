import { useState,useMemo } from 'react'



function App() {
  const [count, setCount] = useState(0)
  const [number,setNumber]=useState(1)

//heavy calculation 

const increaseNumber=(num)=>{
  console.log("Heavy Calculation Started")
  let total = 0
  for(let i=0;i<100000000;i++){
    total += i
  }
  console.log("Calculation Completed", total)
  return num+1
}
const result = useMemo(()=>{
  return increaseNumber(number)
},[number])



  return (
    <>
        <h1>Count:{count}</h1>
        <button onClick={() => setCount(count + 1)}>Increase Count</button>
        <h2>Number:{result}</h2>
        <button onClick={() => setNumber(number + 1)}>Increase Number</button>
    </>
  )
}

export default App
