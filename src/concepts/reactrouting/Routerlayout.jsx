import React from 'react'
import Home from './Pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Project from './Pages/Project'
import Mainpage from './components/Mainpage'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Privaterouting from './privaterouting/Privaterouting'

const Routerlayout = () => {
    const routes=createBrowserRouter([
        {
            path:'/',
            element:<Mainpage/>,
            children:[
                {
                    path:'/home',
                    element:<Home/>
                }
                ,{
                    path:"/about",
                    element:<About/>
                }
                ,
                {
                    path:"/contact",
                    element:<Contact/>
                }
                ,
                {
                    path:"/project",
                    element:<Project/>
                }
                ,
                {
                    path:"/login",
                    element:<Login/>
                }
                ,
                {
                    path:"/dashboard",
                    element:<Privaterouting>
                        <Dashboard/>
                    </Privaterouting>
                }
            ]
        }
        
    ])

  return <RouterProvider router={routes}/>
}

export default Routerlayout