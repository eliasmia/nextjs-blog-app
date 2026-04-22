 "use client";
import { Span } from 'next/dist/trace';
import React, { useState } from 'react'
import NavItem from './header/NavItem';
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";


function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <span className='text-white text-xl'><IoMdClose /></span>: <span className='text-white text-xl'><FaBars /></span>}
        </button>

         {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 z-50  flex flex-col items-center mobile-menu">
            <NavItem/>
        </div>
      )}
    </>
  )
}

export default MobileMenu