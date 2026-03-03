import React, { useMemo, useState } from 'react'

const Usememohook = () => {

    const [count,setcount]=useState(0)
    const expensivecalculator=useMemo(()=>{
        let sum=0
        for(let i=1;i<=1000000000;i++){
            sum+=1
        }
        return sum
    },[])
    console.log(expensivecalculator);
  return (
    <div>
        <h1>Usememohook</h1>
        <h1 className='text-6xl'>{count}</h1>
        <button className='w-20 h-10 bg-amber-400' onClick={()=>setcount(count+1)}>click</button>
    </div>
  )
}

export default Usememohook