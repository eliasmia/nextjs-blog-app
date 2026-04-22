import React from 'react'
import Link from 'next/link'

 export const NAV_LINKS = [
  { label: 'Overview', path: '/' },
  { label: 'Curriculum', path: '/curriculum' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Pricing', path: '/pricing' },
];

function NavItem() {
  return (
    <>
      {NAV_LINKS.map((link) => (
         <Link key={link.path} href={link.path}  className="text-white hover:text-gray-300 transition-colors duration-300">
           {link.label}
         </Link>
      ))}
    </>
      
  )
}

export default NavItem