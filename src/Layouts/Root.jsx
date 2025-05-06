import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';

function Root() {
  return (
    <div className='max-w-11/12 mx-auto'>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  );
}

export default Root;