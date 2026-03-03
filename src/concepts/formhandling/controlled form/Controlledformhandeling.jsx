import React, { useState } from 'react'

const Controlledformhandeling = () => {

    const[formData,setformdata]=useState({
        username:"",
        // email:"",
        // password:"",
        // phoneno:""
    })

    const [errors,seterrors]=useState(null)

    const handleinput=(e)=>{


        const{name,value}=e.target
        seterrors(null)
        setformdata({...formData,[name]:value})
    }



    const handleform=(e)=>{


        e.preventDefault()
        // console.log(username);
        if (! formData.username) {
            seterrors(true)
        }

        setformdata({
            username:""
        })
    }


  return (
    <div className='from'>
        <form onSubmit={handleform}>
            <input type="text" placeholder='username' name='username' onChange={handleinput} value={formData.username}/>
            {
                errors?  <p style={{color:"red"}}>username is required <sup>*</sup></p>:""

            }




            {/* <br />
            <input type="email" placeholder='email' name='email' onChange={handleinput}/>
            <br />
            <input type="password" placeholder='password' name='password' onChange={handleinput}/>
            <br />
            <input type="number" placeholder='phoneno' name='phoneno' onChange={handleinput}/> */}
            {/* <br /> */}
            <button>submit</button>
            
            
        
        
        </form>
        {/* <hr /> */}
        {/* <hr />  */}
        <h1>{formData.username}</h1>
        <h1>{formData.email}</h1>
        <h1>{formData.password}</h1>
        <h1>{formData.phoneno}</h1>

        
    </div>
  )
}

export default Controlledformhandeling