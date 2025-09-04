import React from "react"
import Title from "./Title"
import { assets, exclusiveOffers } from "../assets/assets"
 
 

const ExclusiveOffers=()=>{
 
return (
  <div>
     <div className="flex flex-col md:flex-row items-center justify-between w-full ">
         <Title align='left' title='ExclusiveOffers' subtitle='Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.'/>
         <button className="group flex-items-center gap-2 font-medium cursor-pointer max-md:mt-12">
            view all offers 
            <img src={assets.arrowIcon} alt="arrowIcon" className="group-hover:traslate-x-1 transition-all"/>
         </button>
         
     </div>
     <div className="grid  grid:cols md:grid-cols-2 lg:grid-cols-3  gap-6 mt-12 ">
        {exclusiveOffers.map((item)=>(
            <div key={item._id} className="group relative flex flex-col items-start jutify-between gap-1 pt-12 md:pt-18 px-4 rounded-xl text-white bg-no-repeat bg-cover bg-center" style={{
                backgroundImage:`url(${item.image})`
            }}>
                <p className=" px-3 py-1 absolute top-4  left-4  text-xs bg-white text-gray-800 font-medium rounded-full ">{item.priceoff} %    OFF</p>
                <div>
                    <p className="text-2x; font-medium text-playfair">  {item.title}</p>
                    <p> {item.description}</p>
                    <p className="text-xs text-white/70 mt-3"> {item.expirydate}</p>
            
                </div>
                 <button className="group flex-items-center gap-2 font-medium cursor-pointermt-4 mb-5 ">
            view all offers 
            <img src={assets.arrowIcon} alt="arrowIcon" className="group-hover:traslate-x-1 invert"/>
         </button>
        
            </div>
        ))}
     </div>
  </div>
)
}

export default ExclusiveOffers