// src/Components/Navbar/Navbar.jsx
import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../AuthContext/AuthProvider";
import { toast } from "react-toastify";
import { ToastContainer } from 'react-toastify';

const Navbar = () => {
  const { user, logout, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout()
      .then(() => {
        toast.success("Logged out successfully!");
        navigate("/");
      })
      .catch((error) => console.error(error));
  };

  const handleProfileClick = () => {
    navigate("/dashboard");
  };

  if (loading) {
    return <div className="navbar bg-base-100 w-11/12 mx-auto"></div>;
  }

  return (
    <div className="shadow-sm">
      <div className="navbar bg-base-100 w-11/12 mx-auto">
        {/* Navbar start */}
        <div className="navbar-start">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
            >
              <li className="font-semibold">
                <NavLink to="/">Home</NavLink>
              </li>
              <li className="font-semibold">
                {user ? (
                  <button onClick={handleProfileClick}>My Profile</button>
                ) : (
                  <NavLink to="/login">My Profile</NavLink>
                )}
              </li>
            </ul>
          </div>
          <NavLink to="/" className="btn btn-ghost text-xl normal-case">
            Kid's Toys
          </NavLink>
        </div>

        {/* Navbar center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li className="font-semibold">
              <NavLink to="/">Home</NavLink>
            </li>
            <li className="font-semibold">
              {user ? (
                <button onClick={handleProfileClick}>My Profile</button>
              ) : (
                <NavLink to="/login">My Profile</NavLink>
              )}
            </li>
          </ul>
        </div>

        {/* Navbar end */}
        <div className="navbar-end">
          {user ? (
            <>
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-10 h-10 rounded-full mr-3 border"
                  title={user.displayName || user.email}
                />
              )}
              <button
                onClick={handleLogout}
                className="btn bg-red-500 text-white hover:scale-105 transition-transform duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login">
              <button className="btn bg-blue-500 text-white hover:scale-105 transition-transform duration-200">
                Login
              </button>
            </NavLink>
          )}
        </div>
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Navbar;
