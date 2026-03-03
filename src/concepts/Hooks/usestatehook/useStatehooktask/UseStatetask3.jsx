import { useState } from "react"
import { MdDelete } from "react-icons/md"
import { Atom } from "react-loading-indicators"


const UseStateTask3=()=>{

    const[userData,setUserData]=useState([])
    const[loading,setloading]=useState()


    const fdata=async()=>{
        setloading(true)
        try{
            const data=await fetch("https://fakestoreapi.com/products")
            const res=await data.json()
            setTimeout(()=>{
                setUserData(res)
                setloading(false)
            },1100)

        }
        catch (error) {
      console.log(error)
        }
    }
    const deleteUser=(id)=>{
        const filterUsers=userData.filter((ele)=>ele.id !==id)
        setUserData(filterUsers)
    }
     console.log(userData)
    return(
<div className="mainpage">
    <button className="btn" onClick={fdata}>Fetch Data</button>
<div>
   {
    loading? <div className="load">
         <Atom color="#030320" size="large" text="Loading" textColor="#040216"/>
    </div>:<div className="box">
                {userData.map((user)=>(
                    <div className="card" key={user.id}>
                        <img className="img"src={user.image} alt=""/>
                        <div className="page">
                            <p>ID:{user.id}</p>
                            <p>{user.title}</p>
                            <button className="deleteBtn" onClick={()=>deleteUser(user.id)} ><MdDelete
                             color="red
                             " size={25}/></button>
                        </div>
                    </div>
                ))}
            </div>
   }
    </div>

        </div>
    )
}
export default UseStateTask3