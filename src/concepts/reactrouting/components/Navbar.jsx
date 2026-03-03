import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full h-19.5 bg-linear-to-r from-cyan-200 via-violet-500 to-fuchsia-500 flex items-center justify-around p-3.5'>
        <div className='w-[15%] h-full flex items-center justify-center text-white text-3xl tracking-wider'>logo</div>
        <ul className='w-[40%] h-full flex items-center justify-evenly'>
            <li className='p-2 capitalize text-lg text-white hover:underline cursor-pointer'><Link to="/home">home</Link></li>
            <li className='p-2 capitalize text-lg text-white hover:underline cursor-pointer'><Link to="/about">about</Link></li>
            <li className='p-2 capitalize text-lg text-white hover:underline cursor-pointer'><Link to="/project">projects</Link></li>
            <li className='p-2 capitalize text-lg text-white hover:underline cursor-pointer'><Link to="/contact">contact</Link></li>
        </ul>
        <button className='w-15 h-10 rounded-xl text-white bg-blue-300 hover:bg-blue-900 hover:cursor-pointer hover:text-blue-50 transition-all 3s '><Link to="/login">login</Link></button>

    </div>
  )
}

export default Navbar