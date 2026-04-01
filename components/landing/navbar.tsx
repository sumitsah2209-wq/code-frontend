"use client"
import React , { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-black text-black tracking-tighter cursor-pointer">
              MODERN<span className="text-blue-600">SHOP</span>
            </span>
          </div>

          
          <div className="hidden lg:flex space-x-8 items-center">
            <a href="#" className="text-sm font-semibold text-gray-700 hover:text-blue-600 uppercase tracking-wide">Home</a>
            <a href="#" className="text-sm font-semibold text-gray-700 hover:text-blue-600 uppercase tracking-wide">Products</a>
            <a href="#" className="text-sm font-semibold text-gray-700 hover:text-blue-600 uppercase tracking-wide">Contact Us</a>
            <a href="#" className="text-sm font-semibold text-gray-700 hover:text-blue-600 uppercase tracking-wide">About Us</a>
          </div>

          
          <div className="flex items-center space-x-5">
           
            <button className="hidden sm:block text-gray-500 hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>

            
            <button className="text-gray-500 hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </button>

            
            <button className="text-gray-500 hover:text-black relative">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                2
              </span>
            </button>

            
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-gray-500">
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-gray-50`}>
        <div className="px-6 py-4 space-y-3">
          <a href="#" className="block text-lg font-medium text-gray-800">New Arrivals</a>
          <a href="#" className="block text-lg font-medium text-gray-800">Men</a>
          <a href="#" className="block text-lg font-medium text-gray-800">Women</a>
          <a href="#" className="block text-lg font-medium text-gray-800 hover:text-red-500">Sale %</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
