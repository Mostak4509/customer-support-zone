
import React from 'react';


const Banner = () => {
  return (
    <div className='max-w-[1200px] mx-auto flex gap-4 mt-6 '>
      <div className='border-2 border-red-500 h-[250px] w-1/2  bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-lg'>

     <div className=''>
       <h1 className='font-bold text-2xl text-white flex items-center justify-center mt-15'>In-Progress</h1>
      <span className='font-bold text-6xl text-white flex items-center justify-center'>0</span>
     </div>

      </div>
      <div className='border-2 border-green-500 h-[250px] w-1/2 bg-gradient-to-r from-[#54CF68] to-[#00827A] rounded-lg'>

     <div className=''>
       <h1 className='font-bold text-2xl text-white flex items-center justify-center mt-15'>Resolved</h1>
      <span className='font-bold text-6xl text-white flex items-center justify-center'>0</span>
     </div>

      </div>
    </div>

    
  );
};

export default Banner;