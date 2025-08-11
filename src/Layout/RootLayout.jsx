import React from "react"
import Navbar from "../Components/Navbar"
import { Outlet } from "react-router-dom"

function RootLayout() {


  return (
    <>
      <Navbar/>
     <div className="Container">
      <Outlet/>
     </div> 
    </>
  )
}

export default RootLayout