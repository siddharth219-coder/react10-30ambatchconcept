import React, { createContext } from 'react'
import C1 from './C1'
import A1 from './A1'

export const Globalcontext=createContext()


const Contextapi = () => {
    const data={
        usernmae:"sundari",
        msg:"i love you"
    }
  return (
    <div>
        <Globalcontext.Provider value={data}>
            <C1/>
            <A1/>
        </Globalcontext.Provider>
    </div>
  )
}

export default Contextapi