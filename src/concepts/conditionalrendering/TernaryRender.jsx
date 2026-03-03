const TernaryRender=()=>{
 
    let value=false
    let per=30
    let theme="light"
    return(
        <div>
            {value? <h1>hello</h1>:<h1>byy</h1>}
            {(per>70)?<p>A grade</p>:(per>50&&per<70)?<p>B grade</p>:<p>fail</p>}
            <h1 style={theme==="dark"?{backgroundColor:"red"}:{backgroundColor:"blue"}}>Sundari</h1>
            <div className={`box ${theme==="dark"?"dark":"light"}`}></div>
        </div>
    )
}
export default TernaryRender