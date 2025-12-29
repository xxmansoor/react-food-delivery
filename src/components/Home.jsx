import React from 'react'
import heroImg from '../assets/herose.png';
import {Link} from 'react-router-dom'
const Home = () => {
  return ( 
    <div className="flex flex-col md:flex-row justify-center items-center p-30 gap-8">
    <div className="p-4 font-bold text-center md:text-left">
    <h1 className="text-4xl mb-4">
      Welcome to <br />
      <span className="text-[#660033]">Graduate Food!</span>
    </h1>
    <h2 className="text-2xl font-semibold text-[#996600] mb-4">
      Bringing Graduate Meals to Your Table
    </h2>
    <p className="max-w-md text-gray-600 mb-6">
      Hungry after a long day of classes or work? Graduate Food brings you fresh,
      delicious meals made just for busy students and professionals. Skip the
      cooking and enjoy a hot plate delivered right to your door. Order now and
      taste the comfort!
    </p>
    <Link to='/Menu'>
    <button className="cursor-pointer bg-green-950 w-40 h-12 rounded-2xl text-white hover:bg-[#660033] transition">
      Visit Menu
    </button>
    </Link>
    </div>

    <div className="mt-8 md:mt-0 md:ml-8 transform hover:scale-110 transition duration-300">
    <img src={heroImg} alt="Delicious food" className="w-[500px] h-[400px] rounded-2xl object-cover" />
    </div>
</div>

  )
}

export default Home
