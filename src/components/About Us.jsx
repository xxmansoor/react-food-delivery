import React from 'react'
import missionImg from '../assets/mission.png'
const About_Us = () => {
  return (

     <div className='flex items-center justify-center  p-30 gap-30'>
      <div className='transform hover:scale-110 transition duration-300'>
        <img src={missionImg} alt="" className='w-[300px] rounded-2xl' />
      </div>
      <div className='text-center '>
        <h2 className='text-3xl font-bold text-[#660033]'>WHY GRADUATE FOOD?</h2>
        <p className='text-gray-600 font-bold'> At Graduate Food, we believe that busy students and professionals deserve delicious, nourishing meals without the stress of cooking...</p>
      </div>
     </div>
     
  )
}

export default About_Us
