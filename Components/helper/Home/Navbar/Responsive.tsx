"use client"
import React, { useState } from 'react';
import MobileNav from './MobileNav';
import Navbar from './Navbar';




const Responsive = () => {
   const [showNav,setshowNav]=useState(false);
    const openNavHandler =()=>setshowNav(true);
    const closeNavHandler =() =>setshowNav(false);

    return (
        <div>
          <Navbar openNav={openNavHandler}/>
            <MobileNav showNav={showNav} closeNav={closeNavHandler}/>
        </div>
    );
};

export default Responsive;