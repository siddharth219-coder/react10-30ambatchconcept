import React, { useEffect, useState } from 'react'
import Table from './Table'
import { toast } from 'react-toastify'

const Useeffecttask1 = () => {

    const[products,setproducts]=useState([])

    const getdata=async () => {
        try {
            const get=await fetch("https://fakestoreapi.com/products")
            const got= await get.json()
            setproducts(got)
            console.log(products);
        } catch (error) {
            toast.error("failed to fetch data",{position:"top-center"})
        }
    }
    useEffect(() => {
        getdata()
    }, [])


  return (
    <div>
        <h1>UseEffectTask1</h1>
        {
            products.length === 0 ? <h1>Loading...</h1>:<Table products={products} />
        }
    </div>
  )
}

export default Useeffecttask1