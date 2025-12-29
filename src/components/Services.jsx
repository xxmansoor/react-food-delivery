import React from 'react';
import { FaTruck, FaLeaf, FaDollarSign, FaUtensils, FaCalendarAlt, FaGraduationCap } from 'react-icons/fa';

const Services = () => {
  return (
    <div className="p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-center text-[#660033] mb-8">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">   
        {/* Service 1 */}
        <div className=" transform hover:scale-110 transition duration-300 bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
          <FaTruck className="text-5xl text-[#996600] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
          <p className="text-gray-600">Get your meal delivered piping hot in record time.</p>
        </div>
        {/* Service 2 */}
        <div className=" transform hover:scale-110 transition duration-300 bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
          <FaLeaf className="text-5xl text-[#996600] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
          <p className="text-gray-600">We only use the freshest and healthiest ingredients.</p>
        </div>
        {/* Service 3 */}
        <div className=" transform hover:scale-110 transition duration-300 bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
          <FaDollarSign className="text-5xl text-[#996600] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Affordable Prices</h3>
          <p className="text-gray-600">Delicious meals that won’t break the bank.</p>
        </div>
        {/* Service 4 */}
        <div className=" transform hover:scale-110 transition duration-300 bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
          <FaUtensils className="text-5xl text-[#996600] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Custom Meals</h3>
          <p className="text-gray-600">Choose ingredients and customize your order easily.</p>
        </div>
        {/* Service 5 */}
        <div className=" transform hover:scale-110 transition duration-300 bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
          <FaCalendarAlt className="text-5xl text-[#996600] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Event Catering</h3>
          <p className="text-gray-600">We cater for student events, parties, and meetups.</p>
        </div>
        {/* Service 6 */}
        <div className=" transform hover:scale-110 transition duration-300 bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
          <FaGraduationCap className="text-5xl text-[#996600] mb-4" />
          <h3 className="text-xl font-semibold mb-2">Student Discounts</h3>
          <p className="text-gray-600">Special offers and discounts for university students.</p>
        </div>
      </div>
    </div>
  );
};

export default Services;
