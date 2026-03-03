import { useRef } from "react";
import { toast } from "react-toastify";

const Uncontrolledform=()=>{

    const usernameRef=useRef(null)
    const maleRef=useRef(null)
    const femaleRef=useRef(null)
    const othersRef=useRef(null)
    const handleform=(e)=>{
        e.preventDefault()
        const username=usernameRef.current.value
        const gender=(maleRef.current.checked)?"male":(femaleRef.current.checked)?"female":(othersRef.current.checked)?"others":null


        console.log(gender);
    }

    return(
        
        <>
        <h1>hello</h1>
        <form onSubmit={handleform} >
            <input type="text" placeholder="enter your name" ref={usernameRef} />
            <br />
        <label htmlFor="male">
            <input type="radio" value="male" id="male" name="gender" ref={maleRef}/>
            male
        </label>
        <label htmlFor="female">
            <input type="radio" value="female" id="female" name="gender" ref={femaleRef}/>
            female
        </label>
        <label htmlFor="other">
            <input type="radio" value="other" id="other" name="gender" ref={othersRef}/>
            other
        </label>
            <button>SUBMIT</button>
        </form>
        </>
    )
}

export default Uncontrolledform