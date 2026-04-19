import Title from '@/components/Title/Title';
import Link from 'next/link';
import React from 'react';

const Contact = () => {
      return (
            <div>
                  <Title> My Contact Information 0196644744</Title>
                  <nav className='space-x-5'>
                        <Link href="/about/contact" className="text-gray-300 hover:text-white ml-4">contact</Link>
                        <Link href="/about/teams" className="text-gray-300 hover:text-white ml-4">Teams</Link>
                  </nav>
            </div>
      );
};

export default Contact;