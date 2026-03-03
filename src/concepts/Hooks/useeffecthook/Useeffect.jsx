import React, { useEffect, useState } from 'react'

const Useeffect = () => {
    const [count,setcount]=useState(0)
    const[val,setval]=useState(0)
    const fdata=()=>{
        console.log("fdata fun");
    }

    // useEffect(()=>{

    //     fdata()
    // },[count,val])

    useEffect(()=>{
        fdata()
    })

  return (
    <div>
        <h1>useeffecthome</h1>
        <h2>{count}</h2>
        <p>{val}</p>
        <button onClick={()=>setcount(count+1)}>Update</button>
        <button onClick={()=>setval(val+1)}>Update</button>
    </div>
  )
}

export default Useeffect