
import { useRef } from "react"
import "./Userefhook.css"


const Userefhooktask1=()=>{
    

    const themeref=useRef()

    const changetheme=()=>{
        themeref.current.classList.toggle("dark")
    }

    return (
        <div className="homepage " ref={themeref}>
            

            <button onClick={changetheme}>theme</button>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita quis voluptatum consequuntur consequatur odit soluta distinctio officia velit! Enim incidunt officia rerum nisi quae temporibus facere? Vitae, repellendus. Adipisci laudantium a tempore culpa cumque laborum itaque, optio consequuntur ab quos assumenda aliquam, repellendus aspernatur quidem minus beatae eveniet iste, aperiam facilis eius repudiandae. Quidem a officiis, in ab error non doloremque quisquam odit numquam suscipit rem odio? Debitis dolores sed voluptas explicabo officiis eius aspernatur, perspiciatis blanditiis quas quaerat qui eligendi, voluptatibus ducimus quis, adipisci repellendus ratione possimus similique aperiam omnis nostrum? Corporis voluptas, consequuntur veniam quis laudantium odit sequi.</p>
        </div>
    )
}

export default Userefhooktask1