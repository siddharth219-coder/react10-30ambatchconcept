import { useState } from "react"
import WOLF from "../assets/Wolf.jpg"
import { IoLocationSharp } from "react-icons/io5"
import { IoIosWater } from "react-icons/io"
const Card=()=>{
   
   
   const [users,update]=useState(
    {
        name:"Siddharth Mohanty",
        age:25,
        email:"Siddharthmohanty704@gmail.com",
        gender:"Male",
        phoneno:9348178305,
        bloodgrp:"A+",
        location:"bhubaneswar"
    }
   )

   const {name,age,email,gender,phoneno,bloodgrp,location}=users

   const updateName=()=>{
    const value=prompt("Enter your name")
    value? update({...users, name:value}):null
   }
   const updateage = () => {
    update({ ...users, age: users.age + 1 });
   }
   const updateemail=()=>{
    const value=prompt("Enter your email")
    value? update({...users, email:value}):null
   }
   const updategender=()=>{
    const value=prompt("Enter your gender")
    value? update({...users, gender:value}):null
   }
   const updatephoneno=()=>{
    const value=prompt("Enter your phoneno")
    value? update({...users, phoneno:value}):null
   }
   const updatebloodgrp=()=>{
    const value=prompt("Enter your bloodgrp")
    value? update({...users, bloodgrp:value}):null
   }
   const updatelocation=()=>{
    const value=prompt("Enter your location")
    value? update({...users, location:value}):null
   }

    return (
        <div className="top">
            <div className="card">
            <div className="img">
                <img src={WOLF} alt="" />
            </div>
            <div className="data">
                <p>Name: {users.name}</p>
                <p>Age: {users.age}</p>
                <p>Email: {users.email}</p>
                <p>Gender: {users.gender}</p>
                <p>Phone.No: {users.phoneno}</p>
                <p><IoIosWater fill="red" />Bloodgrp: {users.bloodgrp}</p>
                <p><IoLocationSharp />Location: {users.location}</p>
            </div>
            </div>
            <div className="btns">
                <button onClick={updateName}>N</button>
                <button onClick={updateage}>A</button>
                <button onClick={updateemail}>E</button>
                <button onClick={updategender}>G</button>
                <button onClick={updatephoneno}>P</button>
                <button onClick={updatebloodgrp}>B</button>
                <button onClick={updatelocation}>L</button>
            </div>
        </div>
    )
}

export default Card