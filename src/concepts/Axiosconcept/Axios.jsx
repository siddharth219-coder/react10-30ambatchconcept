import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Axios = () => {
    const [products,setproducts]=useState([])

    //! axios is a third party library which is used to handle the api request in frontend 

    const fdata=async () => {
        const {data}=await axios.get("https://fakestoreapi.com/products")
        // console.log(data);
        setproducts(data)
    }
    useEffect(()=>{
        fdata()
    },[])
  return (
    <div>
        <h1>Axios concept</h1>
        {
            products.length===0?<h3>loading....</h3>:products.map((ele,index)=>{
                return <h2 key={index}>{ele.title}</h2>
            })
        }
    </div>
  )
}

export default Axios