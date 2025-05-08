import React, { use } from 'react';
import { RiAppStoreFill } from 'react-icons/ri';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

function Navbar() {
  const {user, logOut} = use(AuthContext);
  const handleLogOut = () =>{
    logOut()
    .then(() => {
      console.log("logout");
      alert("You Logged Out successfully");
    })
    .catch((error) => {
      console.log(error);
    });
  }
  //console.log(user);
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
            {
              user ? <button onClick={handleLogOut} className='btn btn-primary px-7 font-semibold'>Logout</button> : <Link to="/login" className='btn btn-primary px-7 font-semibold'>Login</Link>
            }
        </div>
    </div>
  );
}

export default Navbar;