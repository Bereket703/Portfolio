import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'

function NewDestinationPage() {
    const destinationData= useLoaderData()
  return (
    <div>
        {destinationData.map((destination)=>
       
         ( <Link>
                 <h4>{destination.country}</h4>
                  <p>{destination.city}</p>
                </Link>
        ))}
    
        
       
    </div>
  )
}

export default NewDestinationPage

export const DestinationLoader = async()=>{
    const res=await fetch("http://localhost:5000/destination")
    return res.json();

}

