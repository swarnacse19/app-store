import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

function Root() {
  return (
    <div>
      <div className='max-w-11/12 mx-auto'><Navbar></Navbar></div>
      <div className='max-w-11/12 mx-auto'><Outlet></Outlet></div>
      <Footer></Footer>
    </div>
  );
}

export default Root;