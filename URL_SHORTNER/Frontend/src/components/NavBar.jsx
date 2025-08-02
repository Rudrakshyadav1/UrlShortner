import React from 'react';
import { useNavigate } from '@tanstack/react-router';

const NavBar = () => {
  const navigate = useNavigate();

  return (
    <div className="top-0 h-16 w-full bg-gray-900 shadow-md flex justify-between items-center px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-semibold text-white">URL SHORTNER.</h1>
      </div>

      <div className="flex items-center space-x-6">
        <button
          onClick={() => navigate({to:"/auth",search:{type: "login"}})}
          className="text-sm text-white hover:text-blue-500 transition duration-200"
        >
          Login
        </button>
        <button
          onClick={() => navigate({to:"/auth",search:{type:"register"}})}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default NavBar;
