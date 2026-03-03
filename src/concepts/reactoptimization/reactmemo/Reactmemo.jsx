import React, { useState } from 'react'
import Child from './Child'

const Reactmemo = () => {
    const [count,setcount]=useState(0)
    console.log("Parent");
  return (
    <div>
        <h1>reactmemo</h1>
        <p>{count}</p>
        <button className='w-20 h-10 rounded-2xl bg-blue-600' onClick={()=>setcount(count+1)}>click</button>
        <hr />
        <Child name={count}/>
    </div>
  )
}

export default Reactmemo