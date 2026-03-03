import React, { useState } from 'react'
import { LuEyeClosed, LuEye } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'

const Login=()=>{

  const [formData,setFormData]=useState({
    email: "",
    password: ""
  })

  const [showPassword,setShowPassword]=useState(false)
  const navigate=useNavigate({})

  const handleChange=(e)=>{
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit=(e)=>{
    e.preventDefault()
    localStorage.setItem("jwt_token",JSON.stringify("sdisjdiwjdiw"))
    navigate("/dashboard")
  }

  return (
    <div className='w-screen h-screen flex justify-center items-center bg-gray-100'>
      
      <form onSubmit={handleSubmit}className='bg-white h-[300px] rounded-lg shadow-md w-87.5 flex flex-col items-center justify-center gap-2.5'>
        <h2 className='text-2xl font-semibold mb-6 text-center'>Login</h2>
        <div className='w-[80%]'>
          <label className='block mb-1 text-sm font-medium'>Email</label>
          <input type="email"name="email"value={formData.email}onChange={handleChange}placeholder="Enter your email"className='w-full h-[50px] border border-gray-300 rounded-md  focus:outline-none focus:ring-2 focus:ring-blue-400 'required/>
        </div>
        <div className='w-[80%] relative '>
          <label className='block mb-1 text-sm font-medium'>Password</label>

          <input type={showPassword ? "text":"password"} name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" className='w-full h-12.5 border border-gray-300 rounded-md  pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400'required/>
          <div className='absolute right-3 top-9 cursor-pointer text-gray-600' onClick={() => setShowPassword(!showPassword)} >
            {
                showPassword ? <LuEyeClosed size={20}/>:<LuEye size={20} />
            }
          </div>
        </div>
        <button type="submit"className='w-[100px] h-9 bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition'>Login</button>
      </form>
    </div>
  )
}

export default Login