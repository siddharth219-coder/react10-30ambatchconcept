import React, { useContext } from 'react'
import Contextapi, { Globalcontext } from './Contextapi'

const C4 = () => {
    const res=useContext(Globalcontext)
    console.log(res);
  return (
    <div>C4</div>
  )
}

export default C4