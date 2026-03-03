import Card from "./Card"

const Defaultprops=()=>{


    const data=[
        {
            name:"sundari",
            age:23
        }
        ,
        {
            age:45
        }
        ,
        {
            name:"sheela"
        }
    ]
    return (
        <div>
            {
                data.map((ele,index)=>{
                    return (
                        <div>
                            <Card key={index} name={ele.name} age={ele.age}/>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Defaultprops