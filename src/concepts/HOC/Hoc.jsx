import React from 'react'
import Petrol from './Petrol'
import Bike from './Bike'

const Hoc = () => {
  return (
    <div>
        <Petrol>
            <Bike name="h2r"/>

            <Bike name="splendor"/>
        </Petrol>
    </div>
  )
}

export default Hoc