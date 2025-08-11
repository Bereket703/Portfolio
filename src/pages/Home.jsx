import React from "react"
import travel from '../assets/travel.webp'


function Home() {


  return (
    <>
    <img className="homeImg" src={travel} alt="travel pic"  width={650} height={450}/>
    <div className="h3P">
      
      <h3>"Welcome to WanderLite – Your Gateway to Adventure!"</h3>
      <p>Discover the beauty of the world, one destination at a time. 
        From hidden gems to popular hotspots, 
        we bring you inspiring travel guides, tips, 
        and recommendations to make your journey unforgettable.</p>

    </div>
    
    

     
      
    </>
  )
}

export default Home
