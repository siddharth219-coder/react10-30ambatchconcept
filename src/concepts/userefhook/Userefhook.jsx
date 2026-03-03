import { useRef } from "react"

const Userefhook=()=>{


    const nameref=useRef()

    const nameupdate=()=>{
        nameref.current.innerText="leela"

    }

    console.log("hi");


    return(
        <div>
            <h1 ref={nameref}>sundari</h1>
            <button onClick={nameupdate}>update name</button>
        </div>
    )
}

export default Userefhook