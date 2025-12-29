import React from 'react'
import Product from './cards/Product'
import card1 from '../assets/card1.png';
import card2 from '../assets/card2.png';
import card3 from '../assets/card3.png';
import card4 from '../assets/card4.png';
import card5 from '../assets/card5.png';
import card6 from '../assets/card6.png';
const Menu = () => {
  
  return (
  <div className="p-30 bg-gray-50">
  <h2 className="text-3xl font-bold text-center text-[#660033] mb-8">Our Menu</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <Product Title="Burger" price={300} disc="Classic Burger" src={card1} />
    <Product Title="Pizza" price={250} disc="Tasty pizza" src={card2} />
    <Product Title="Salad" price={180} disc="Fresh Salad" src={card3} />
    <Product Title="Pasta" price={400} disc="Pasta" src={card4} />
    <Product Title="Wrap" price={220} disc="Chicken Wrap" src={card5} />
    <Product Title="Sandwich" price={150} disc="Veg Sandwich" src={card6} />
  </div>
</div>

  )
}

export default Menu
