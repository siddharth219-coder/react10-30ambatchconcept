import React from 'react'

const Child = ({name}) => {
    console.log("Child");
  return (
    <div>
        Child
        <p className='text-2xl'>{name}</p>
    </div>
  )
}

export default React.memo(Child)