import Child from "./Child"

const Parent=()=>{
    return(
        <div id="parent" className="parent">
            <Child name="sundari" age={22} email="uhdehd@gmail.com"/>
            <Child name="mala" age={25} email="udshdu@gmail.com"/>
            <Child name="leela" age={17} email="ushiahi@gmail.com"/>
        </div>
    )
}

export default Parent