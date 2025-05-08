import React, { use } from 'react';
import { RiAppStoreFill } from 'react-icons/ri';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

function Navbar() {
  const {user} = use(AuthContext);
  return (
    <div className='flex justify-between items-center my-6'>
        <div className='flex items-center gap-2'>
            <RiAppStoreFill size={40} color='blue'/>
            <h2 className='text-2xl font-semibold'>AppStore</h2>
        </div>
        <div className='flex gap-7 text-xl font-medium text-gray-400'>
        <NavLink to="/">Apps</NavLink>
        <NavLink to="/profile">MyProfile</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        </div>
        <div>
            <Link to="/login" className='btn btn-primary px-7 font-semibold'>Login</Link>
        </div>
    </div>
  );
}

export default Navbar;