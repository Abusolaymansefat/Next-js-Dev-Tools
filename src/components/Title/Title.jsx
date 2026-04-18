import React from 'react';

const Title = ({ children }) => {
      return (
            <div className='bg-gradient-to-r from-sky-50 to-sky-200 p-4 py-5 rounded-lg shadow-lg text-center text-[#333]'>
                  <h2 className='text-5xl'>{children}</h2>
            </div>
      );
};

export default Title;