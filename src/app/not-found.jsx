import Link from 'next/link';
import React from 'react';
import { montserrat } from './layout';

const NotFound = () => {
    return (
        <div className='flex  text-center items-center justify-center flex-col p-10'>
            <h1 className= {`${montserrat.className} text-4xl text-purple-500`} >This Page is Not Found</h1> <br />
            <Link href={'/'}>
            <button className='btn btn-primary bg-purple-500 text-white'>Back to Home</button>
            </Link>
        </div>
    );
};

export default NotFound;