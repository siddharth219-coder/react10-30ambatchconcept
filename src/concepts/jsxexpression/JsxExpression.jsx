const JsxExpression = () => {

    // jsx expression is used to access the js variables or functions inside the jsx | html
    // syntax----->{} 

    //! Note: inside the jsx expression it is not possible to declare a variable but is is possible to initialized a varibale

    //! how to use js functions || how to call js functions  

    // if a function is returning a jsx element then only we called as a component if its not returning any jsx element then it is a js function

    //! inside the jsx expression if we want to use conditional then we need to use ternary operator . if i want to use loop then map method
    let usrname = "sundari"
    let main
    let arr = ["sundari", "mala", "leela"]
    let demo = () => {
        console.log("hdi");
    }
    let is_active = true

    if (is_active = false) {
        console.log("true block");
    } else {
        console.log("false block");
    }
    return (
        <div>
            {/* <h1>{usrname}</h1>
        {usrname="leela"}
        <br />
        {usrname}
        <br />
        {main="mala"}
        <br />
        {main} */}


            {/* {

            let val=20
        } */}


            <button onClick={demo}>click</button>

            {
                is_active ? <h1>i am safe</h1> : <h1>i am dead</h1>
            }

            {/* {
                arr.map((user)=>{
                    return(
                        <h1>{user}</h1>

                    )
                })
                
            } */}
            <h1>{arr[0]}</h1>
            <h1>{arr[1]}</h1>
            <h1>{arr[2]}</h1>

            <hr />
            {
                arr.map((ele) => {
                    return (<h1>{ele}</h1>)
                })
            }
        </div>
    )
}
export default JsxExpression
