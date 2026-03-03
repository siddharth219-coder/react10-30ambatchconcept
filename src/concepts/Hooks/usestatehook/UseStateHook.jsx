import { useState } from "react"



const UseStateHook=()=>{

    const [count,fun]=useState(0)

    const updatevalue=()=>{

        fun(count+1)
    }
    console.log("hello");
    // document.writeln("hello")
    const deletvalue=()=>{
        fun(count-1)
    }
    const reset=()=>{
        fun(0)
    }

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={updatevalue}>+</button>
            <button onClick={deletvalue}>-1</button>
            <button onClick={reset}>reset</button>
        </div>
    )
}

export default UseStateHook