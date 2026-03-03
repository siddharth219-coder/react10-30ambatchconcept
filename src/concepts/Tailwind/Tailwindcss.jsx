import React from 'react'

const Tailwindcss = () => {

    const arr=[1,2,3,4,5,6,7,8,9]
  return (
    <div className='w-screen h-auto flex flex-wrap justify-evenly gap-2.5 p-5'>
        {/* <h1 className='bg-red-500 text-blue-900 text-[50px] uppercase'>hello</h1> */}
        {/* <h2 className='bg-[#0cba0c] font-extrabold line-through'>hello</h2> */}

        {
            arr.map((ele,index)=>{
                return <div key={index} className='w-75 h-75 bg-amber-400 border-2 border-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-900 cursor-pointer hover:bg-emerald-400 hover:scale-105 transition-all duration-300 animate-pulse'>{ele}</div>
            })
        }
        
    </div>
  )
}

export default Tailwindcss