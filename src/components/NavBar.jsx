import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (

    <div className="flex items-center py-4 px-8 bg-cyan-900 justify-between ">

      <h2 className="text-xl font-bold">FRONTIX</h2>

      <div className="flex gap-8 ">
        
        <Link className="text-m font-semibold" to='/'>Home</Link>
        <Link className="text-m font-semibold" to='/about'>About</Link>
         <Link className="text-m font-semibold" to='/courses'>Courses</Link>
        <Link className="text-m font-semibold" to='/product'>Product</Link>
       
        

       
      </div>
    </div>
  );
};

export default NavBar;
