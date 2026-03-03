import React, { useCallback, useState } from 'react'
import Child from '../../reactoptimization/reactmemo/Child'

const Usecallback = () => {
    const[count,setcount]=useState(0)
    console.log("parent");

    const deleteuser=useCallback(()=>{
        console.log("user deleted");
    },[])

  return (
    <div>
        <h1>usecallback hook</h1>
        <p className='text-6xl'>{count}</p>
        <button className='w-15 h-8 bg-blue-400 cursor-pointer' onClick={()=>setcount(count+1)}>click</button>
        <hr />
        <Child data={deleteuser}/>
    </div>
  )
}

export default Usecallback