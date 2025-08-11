import React from "react"
import logo from '../assets/OIP.webp'
import {Link } from "react-router-dom"
import { NavLink,useNavigate } from "react-router-dom"



function Navbar() {
    const navigate=useNavigate();


  return (
    <>
   <div className="navBar">
    <img src={logo} alt="" width="130px" height="120px" />
    <ul>
        <NavLink to='/'><li>Home</li></NavLink>
        <NavLink to='/Destination'><li>Destination</li></NavLink>
        <NavLink to='/NewDestinationPage'><li>New Destination</li></NavLink>
        <NavLink to='/About'><li>About</li></NavLink>
        <NavLink to='/Contact'><li>Contact</li></NavLink>
        
    </ul>
    <button onClick={()=>navigate('/About', {replace:true})}>Get Started</button>
   </div>
     
      
    </>
  )
}

export default Navbar
