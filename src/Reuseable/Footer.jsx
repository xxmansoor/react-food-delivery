import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import logo from '../assets/logo.jpg';

const Footer = () => {
  return (
    <footer className="bg-green-950 text-white py-10 mt-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <img src={logo} alt="Graduate Food" className="w-12 h-12 rounded-full mb-2" />
          <h2 className="text-xl font-bold mb-2">Graduate Food</h2>
          <p className="text-sm text-gray-300">Delivering fresh meals from your favorite restaurants, fast and reliably.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/Menu" className="hover:text-white">Menu</Link></li>
            <li><Link to="/Services" className="hover:text-white">Services</Link></li>
            <li><Link to="/Contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p className="text-gray-300 text-sm">Email: support@graduatefood.com</p>
          <p className="text-gray-300 text-sm">Phone: +123 456 7890</p>
          <p className="text-gray-300 text-sm">Location: Main Campus, City</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="#" className="hover:text-pink-400"><FaInstagram /></a>
            <a href="#" className="hover:text-sky-400"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-400 text-sm mt-10 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} Graduate Food. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
