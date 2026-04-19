import Link from 'next/link';
import React from 'react';

const Header = () => {
      return (
            <div>
                  <header className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between flex-wrap">
                        <Link href="/" className="text-2xl font-bold border-b border-gray-600"> Dev-Tools</Link>

                        <nav className='space-x-5'>

                              <Link href="/about" className="text-gray-300 hover:text-white ml-4">About</Link>
                              <Link href="/about/contact" className="text-gray-300 hover:text-white ml-4">contact</Link>
                              <Link href="/tutorials" className="text-gray-300 hover:text-white ml-4">tutorials</Link>
                              <Link href="/login" className="text-gray-300 hover:text-white ml-4">Login</Link>
                              <Link href="/register" className='text-gray-300 hover:text-white ml-4'>Register</Link>
                        </nav>
                  </header>
            </div>
      );
};

export default Header;