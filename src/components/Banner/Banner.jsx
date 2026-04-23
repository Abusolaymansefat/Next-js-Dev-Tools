"use client";
import { useRouter } from 'next/navigation';

import React from 'react';

const Banner = () => {
      const router = useRouter();

      const handleShare = () => {

            
            const password = prompt("Enter the password to share Dav-Tools;");
            if(password === "1234"){
                  console.log(router)

                  router.push("/dashboard")
            }

            // alert('share button clicked');

      }
      return (
            <div className='text-center space-y-3 bg-linear-60 to-sky-200 from-sky-600 p-10  '>
                  <h1 className='text-4xl text-amber-100 font-bold'> welcome to dev-tools  banner</h1>

                  <button onClick={handleShare} className='bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded'>
                        Shear Dev Tools
                  </button>
            </div>
      );
};

export default Banner;