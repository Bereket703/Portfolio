import React from "react"
import Navbar from "./Components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Destination from "./pages/Destination"
import { Routes,Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom"
import Contact from "./pages/Contact"
import RootLayout from "./Layout/RootLayout"
import ContactLayout from "./Layout/ContactLayou"
import ContactInfo from "./Components/ContactInfo"
import ContactForm from "./Components/ContactForm"
import NotFound from "./Components/NotFound"
import NewDestination from "./Layout/NewDestination"
import NewDestinationPage, { DestinationLoader } from "./pages/NewDestinationPage"






function App() {
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
        <Route index element={<Home/>}/>
        <Route path='Destination' element={<Destination/>}/>
        <Route path='About' element={<About/>}/>
        <Route path='Contact' element={<ContactLayout/>}>
          <Route path="info" element={<ContactInfo/>}/>
          <Route path="form" element={<ContactForm/>}/>
          </Route>

          <Route path="destination" element={<NewDestination/>}>
          <Route index element={<NewDestinationPage/>} loader={DestinationLoader}/>
          
          </Route>
          
           <Route path="*" element={<NotFound/>} />

      </Route>
     
    )
  )


  return (
    <RouterProvider router={router} />
  )
}

export default App
