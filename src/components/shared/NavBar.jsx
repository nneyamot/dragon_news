
"use client"

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';

const NavBar = () => {

    const { data: session,isPending } = authClient.useSession()
    //console.log(session);
    const user = session?.user;
    // console.log(user)
    return (
        <div className='flex justify-between items-center mt-10 container mx-auto'>
            <div></div>
            <div>
                <ul className='space-x-3 flex items-center justify-center'>
                    <li><NavLink href='/'>Home</NavLink></li>
                    <li><NavLink href='/about'>About</NavLink></li>
                    <li><NavLink href='/career'>Career</NavLink></li>
                </ul>
            </div>
            {isPending? (
                <>loading</>
            ) :
                user ? (
                    <div className='flex items-center gap-3'>
                        <h1>hello {user?.name}</h1>
                        <Image src={userAvatar} alt='userAvatar' width='50' height={'50'} ></Image>
                        
                        <button onClick={async()=>await authClient.signOut()} className='btn bg-purple-600 text-white'>LogOut</button>
                    </div>
                ) : (

                    <NavLink href='/login'>
                        <button className='btn bg-purple-600 text-white'>Login</button>
                    </NavLink>
                )
            }
        </div>
    );
};

export default NavBar;