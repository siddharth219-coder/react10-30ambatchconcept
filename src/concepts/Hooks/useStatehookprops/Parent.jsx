import { useState } from "react"
import Child from "./Child"

const Parent=()=>{


    const [count,setcount]=useState(0)
    console.log("parent");
    return(
        <div>
            <h1>{count}in parent</h1>
            <button onClick={()=>{setcount(count+1)}}>update in parent</button>
            <hr />
            <Child count={count} setcount={setcount}/>
        </div>
    )
}

export default Parent