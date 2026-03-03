import React, { useContext } from 'react'
import { Globalcontext } from './Contextapi';

const A1 = () => {

    const res=useContext(Globalcontext)
    console.log(res);
  return (
    <div>A1</div>
  )
}

export default A1