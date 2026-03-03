import React, { useState } from 'react'

const Controllform = () => {

    const [form,setformdata]=useState({
        username:"",
        email:"",
        password:"",
        course:""

    })

    const{username,email,password,course}=form

    const handleinput=(e)=>{
        const {name,value}=e.target
        setformdata({...form,[name]:value})
    }
    const handleform=(e)=>{
        e.preventDefault()

        //! write a logic to send the data to backend
        console.log(form);
        setformdata({
            username:"",
            email:"",
            password:"",
            course:""
        })
    }


  return (
    <div>
        <form onSubmit={handleform}>
            <div>
                <input type="text" placeholder='username' name='username' value={username} onChange={handleinput}/>
            </div>
            <div>
                <input type="email" placeholder='email' name='email' value={email} onChange={handleinput}/>
            </div>
            <div>
                <input type="password" placeholder='password' name='password' value={password} onChange={handleinput}/>
            </div>
            <div>
                <label htmlFor="">Select your course</label>
                <select name="course" onChange={handleinput}>
                    <option value="" selected={!course?true:false}></option>
                    <option value="B-tech">B-tech</option>
                    <option value="B.Sc">B.Sc</option>
                    <option value="MCA">MCA</option>
                    <option value="M.Tech">M.Tech</option>
                </select>
            </div>
            <button>Submit</button>
        </form>
    </div>
  )
}

export default Controllform