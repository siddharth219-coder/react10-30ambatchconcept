// import { IoIosHeartEmpty } from "react-icons/io"

import { useState } from "react"
import { FaHeartBroken } from "react-icons/fa"
import { GoHeartFill } from "react-icons/go"
import { IoIosHeartEmpty } from "react-icons/io"

const Usestatehooktask=()=>{

    const [proposal,setproposal]=useState(null)

    const acceptproposal=()=>{
        setproposal(true)
    }
    const rejectproposal=()=>{
        setproposal(false)
    }
    const reset=()=>{
        setproposal(null)
    }
    return(
        <div className="mainbox">
            <div className="box">
                <div className="heart">
                    {
                    proposal===null?<IoIosHeartEmpty  />:(proposal===true)?<GoHeartFill fill="red"  />:(proposal===false)?<FaHeartBroken fill="red"  />:<IoIosHeartEmpty size={200} />
                }
                </div>
            <div className="btn">
                <button className="btn1" onClick={acceptproposal}>Accept😊</button>
                <button className="btn2" onClick={rejectproposal}>Reject😭😭😭</button>
                <button className="btn3" onClick={reset}>change your mind</button>
            </div></div>
            
        </div>
    )
}

export default Usestatehooktask