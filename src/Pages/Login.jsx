import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
function Login() {
  return (
    <div className="bg-base-200">
      <header className="max-w-11/12 mx-auto">
        <Navbar></Navbar>
      </header>
      <div className="hero my-20">
        <div className="card bg-white w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h2 className="text-2xl font-bold text-center text-blue-600 mb-5">
              Login Here
            </h2>
            <form>
              <label className="label">Email</label>
              <input type="email" className="input mb-5" placeholder="Email" />
              <label className="label">Password</label>
              <input
                type="password"
                className="input mb-5"
                placeholder="Password"
              />
              <div>
                <a className="link link-hover text-neutral-400 font-semibold">
                  Forgot password?
                </a>
              </div>
              <button className="btn bg-blue-600 text-white font-semibold text-xl mt-4 w-full">
                Login
              </button>
              <div className="flex items-center gap-2 my-4">
                <hr className="flex-grow border-t border-gray-500" />
                <span className="text-neutral-400 text-sm">OR</span>
                <hr className="flex-grow border-t border-gray-500" />
              </div>
              <button className="btn bg-black w-full text-white border-[#e5e5e5]">
                <FcGoogle size={25}/>
                Login with Google
              </button>
            </form>
            <p className="font-semibold mt-5 text-center">Don't have an account? <Link to="/register" className="text-pink-700">Register</Link></p>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Login;
