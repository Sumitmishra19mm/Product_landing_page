'use client';
import React, { useState } from 'react'
import Nav from './Nav'
import MoblieNav from './MoblieNav'

const ResponsiveNav = () => {
    const [showNav,setShowNav]= useState(false);

    const handleNavOpen=()=>setShowNav(true);
        const handleNavClose=()=>setShowNav(false);
  return (
    <div>
      <Nav openNav= {handleNavOpen }/>
      <MoblieNav showNav={showNav} closeNav={handleNavClose}  />
    </div>
  )
}

export default ResponsiveNav
