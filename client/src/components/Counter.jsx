import React, { useState, useEffect } from "react"
import axios from "axios"
const Product = () => {

  const [data, setData] = useState([])

  useEffect(() => {
    
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((data)=>{
      setData(data)
      console.log(data)
    })
    .catch("error message")


  }, [])
  return (
    <>
      <h1> Products Deatils</h1>

      <div className="bg-amber-400 min-h-screen p-10">
        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                  
        {
         data.length>0?data.map((prd)=>{
            return(
              <>
              <div key={prd.product_id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-5 flex flex-col ">
              <h3 className="font-bold text-lg text-gray-800">Ttitle:{prd.title}</h3>
              <img src={prd.image} alt="product=image" className="h-40 w-auto object-contain mb-4" />
              <p>Brand:{prd.brand}</p>
              <p className="text-sm text-gray-500 mb-2 ">Category :{prd.category}</p>
              <p className="text-sm text-gray-600 line-clamp-2">description :{prd.description}</p>
                <div className="mt-3 flex justify-between items-center w-full">
                    <span className="text-xl font-semibold text-green-600"> Price:{prd.price} </span>
                    <span  className="bg-yellow-400 px-2 py-1 rounded-lg text-sm font-medium"> Rating :{prd.rating.rate} </span>
                   
                </div>
                  <p className="text-xs text-gray-500">Stock: {prd.rating.count}</p>
              </div>
              </>
            )
          }):<div> <p> No data is found</p> </div>
        }
        </div>
      </div>
    </>
  )
}

export default Product;