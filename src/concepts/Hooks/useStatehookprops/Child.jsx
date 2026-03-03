const Child=({count,setcount})=>{
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>{setcount(count+1)}}>update from child</button>
        </div>
    )
}

export default Child