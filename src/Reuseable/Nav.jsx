import React, { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { User_api } from '../components/API/ApiUrl';
import { api_endpoint } from '../components/API/endpoint';
import axios from 'axios';

const Nav = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);


  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');


  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [signupError, setSignupError] = useState('');

  const [msg,setMsg] = useState("");
  const Nav = useNavigate();

  const closeModals = () => {
    setShowLoginModal(false);
    setShowSignupModal(false);
    setLoginError('');
    setSignupError('');
    setLoginData({ email: '', password: '' });
    setSignupData({ name: '', email: '', password: '', confirmPassword: '' });
  };


  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.id]: e.target.value });
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.id]: e.target.value });
  };

  
  const handleLoginSubmit = (e) => {
    e.preventDefault(); 
    const { email, password } = loginData;

    if (!email || !password) {
      setLoginError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setLoginError('Password must be at least 6 characters.');
      return;
    }

    setLoginError('');
    console.log('Login Success:', loginData);
    closeModals();
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = signupData;

    if (!name || !email || !password || !confirmPassword) {
      setSignupError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setSignupError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setSignupError('Passwords do not match.');
      return;
    }

    setSignupError('');
    closeModals();
    
    console.log('Signup Success:', signupData);

    const userData = {
      username: signupData.name,
      email: signupData.email,
      password: signupData.password
    }
    console.log("User data",userData);

    const URL = User_api + api_endpoint;
    console.log("url", URL);

    axios.post(URL,userData)
      .then((res)=>{
        console.log(res);
        setMsg(res.data);
        Nav("/Menu");
      }).catch((err)=>{console.log("error",err)});

  };

  return (
    <>
      <div className='fixed top-0 left-0 w-full z-50 flex justify-between items-center p-4 bg-green-950 text-white shadow-md'>
        <img src={logo} alt='Graduate-food' className='w-10 h-10 cursor-pointer rounded-full' />
        <ul className='flex justify-between items-center gap-4'>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/About_us'>About us</Link></li>
          <li><Link to='/Menu'>Menu</Link></li>
          <li><Link to='/Services'>Services</Link></li>
          <li><Link to='/Contact'>Contact</Link></li>
          <li>
            <button onClick={() => setShowLoginModal(true)} className='cursor-pointer hover:bg-[#660033] transition  bg-green-950 w-20 h-8 rounded-2xl'>
              Login
            </button>
          </li>
          <li>
            <button onClick={() => setShowSignupModal(true)} className='cursor-pointer hover:bg-[#660033] transition  bg-green-950 w-20 h-8 rounded-2xl'>
              Sign up
            </button>
          </li>
        </ul>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Login</h2>
              <button onClick={closeModals} className="text-gray-500 hover:text-gray-700">&times;</button>
            </div>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your password"
                />
              </div>
              {loginError && <p className="text-red-600 text-sm">{loginError}</p>}
              <button type="submit" className="w-full  text-white py-2 rounded-md bg-green-950 hover:bg-[#550022] transition">
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Sign Up</h2>
              <button onClick={closeModals} className="text-gray-500 hover:text-gray-700">&times;</button>
            </div>
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={signupData.name}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={signupData.password}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Create a password"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={signupData.confirmPassword}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Confirm your password"
                />
              </div>
              {signupError && <p className="text-red-600 text-sm">{signupError}</p>}
              <button type="submit" className="w-full bg-green-950 text-white py-2 rounded-md hover:bg-[#550022] transition">
                Create Account
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;
