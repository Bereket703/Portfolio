import React from 'react'
import { Outlet } from "react-router-dom"

function NewDestination() {
  return (
   
    <div >
      <h3>Our New Destinations...</h3>
      <div className='destination'>
         <div>
        <h2>New York,United State of America</h2>
        <img src="https://cdn.pixabay.com/photo/2019/04/27/20/56/new-york-city-4161240_1280.jpg" alt="" width={350} />
        <p></p>
      </div>
       <div >
        <h2>Paris,France</h2>
        <img src="https://th.bing.com/th/id/R.2fa627776bda3e7581f1fbfd446a544e?rik=mmTIXib74KW2Ng&riu=http%3a%2f%2f3.bp.blogspot.com%2f-eClbTBDPs_A%2fUTCXcKJkU6I%2fAAAAAAAAFxA%2fHgYSTlq9_2Q%2fs1600%2fparis%2cfrance.jpg&ehk=hI1vzUqPse3ZZs1iDr0r5xUZ%2fhQWWQQlzciuBmJFN50%3d&risl=&pid=ImgRaw&r=0" alt="" width={350}/>
        <p></p>
      </div>
      </div>
     
      
      <Outlet/>
    </div>
  )
}

export default NewDestination