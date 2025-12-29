import React, { useEffect, useState } from 'react'


const Product = ({Title,price,disc,src}) => {
  return (
   
  <div className='transform hover:scale-110 transition duration-300 text-center w-80 h-90 rounded-2xl m-auto mt-2 shadow-xl/30   bg-green-950 text-white'>
      <h2 className='text-3xl font-bold '>{Title}</h2>
      <img src={src}  className='w-60 h-60 m-auto rounded-2xl p-2' />
      <p className=' font-bold'>{disc}</p>
      <h3>{price}</h3>
      <button className='cursor-pointer bg-green-900 w-40 h-8 rounded-2xl hover:bg-[#660033] transition-all disabled:opacity-50'>Add to card</button>
    </div>
  )
}

export default Product;
