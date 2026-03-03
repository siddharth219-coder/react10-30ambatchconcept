import { Fragment } from "react"

const Reactfragments=()=>{
    let arr=["sundari","leela","mala","shakila"]

    return(
        <>
            {/* <h1>hello</h1> */}

            {/* <ul>
                {
                    arr.map((ele)=>{
                        return(
                            // <>
                            //     <li>{ele}</li>
                            //     <a href="">{ele}</a>
                            // </>

                            <Fragment>
                                <h1>h11</h1>
                            </Fragment>
                        )
                    })
                }
            </ul> */}

            <Fragment>
                <h1>hi</h1>
            </Fragment>

        </>
    )
}

export default Reactfragments