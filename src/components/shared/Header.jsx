import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';
import { format } from "date-fns";
const Header = () => {
    return (
        <div className='text-center py-8 space-y-5'>
            <Image src={logo} alt='logo' width='200' height='200' className='mx-auto'></Image>
            <p>Journalism Without Fear or Favour</p>
            <h1>{format(new Date(),"EEE MMM dd yyyy")}</h1>
            
           
        </div>
    );
};

export default Header;