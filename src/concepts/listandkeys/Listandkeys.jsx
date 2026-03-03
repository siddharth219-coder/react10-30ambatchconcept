import { Fragment } from "react"

const Listandkeys=()=>{
    
    let arr=["sundari","leela","mala","shakila"]
    

    return(
        <div>
            {
                arr.map((ele,index)=>{

                    return (
                        <Fragment key={index}>
                            <h1>{ele}</h1>
                            <p>li</p>
                        </Fragment>
                    )
                })
            }
        </div>
    )
}

export default Listandkeys