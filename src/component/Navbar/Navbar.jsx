
import React from 'react';

const Navbar = () => {
  return (

<div className="navbar bg-base-100 max-w-[1200px] mx-auto flex justify-between">
  <div className="">
    
    
    <a className="btn btn-ghost text-xl">CS-Ticket System</a>
  </div>
  
  
  <div className=" flex items-center gap-3 ">
    <div className=' '>
     <ul className='flex gap-3'>
      <li><a>Home</a></li>
      <li><a>FAQ</a></li>
      <li><a>Changelog</a></li>
      <li><a>Blog</a></li>
      <li><a>Download</a></li>
      <li><a>Contact</a></li>
    </ul>
   </div>
   
    <div>
      <a className="btn bg-[#422AD5] text-white rounded-sm">+ New Ticket</a>
    </div>
  </div>
</div>
  );
};

export default Navbar;