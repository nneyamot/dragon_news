'use client'

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaRegEyeSlash } from 'react-icons/fa';

const LoginPage = () => {

    const [showPassword, setShowPassword] = useState(false);

    const { register,
        handleSubmit, formState: { errors }, } = useForm();

    const handleFormFunction = async (data) => {
        const { data: res, error } = await authClient.signIn.email({
            password: data.password,
            email: data.email,
            callbackURL: '/'

        })
        console.log(res, 'res', 'error', error);
    }

    return (
        <div className='container mx-auto min-h-[80vh]  bg-slate-100 flex justify-center items-center '>
            <div className='bg-white p-6 space-y-5 rounded-2xl'>
                <h1 className='font-bold text-xl mb-5'>Login Your Account</h1>
                <form onSubmit={handleSubmit(handleFormFunction)}>
                    <fieldset className="fieldset w-full">
                        <legend className="fieldset-legend">Email</legend>
                        <input type="email" className="input" placeholder="Type your email" {...register("email", { required: true })} />
                        {
                            errors.email && <p className='text-red-600'> email is required </p>
                        }
                    </fieldset>
                    <fieldset className="fieldset w-full relative">
                        <legend className="fieldset-legend">Password</legend>
                        <input type={ showPassword ? "text" : "password"} className="input" placeholder="Type your password" {...register("password", { required: true })} />
                        {
                            errors.password && <p className='text-red-600'> password is required </p>
                        }
                        <span onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-4 cursor-pointer'>
                          { showPassword? <FaEye ></FaEye>: <FaRegEyeSlash />
}  
                        </span>

                    </fieldset>
                    <button className='btn bg-slate-800 text-white w-full mt-5'>Login</button>
                </form>
                <p>Don t have an account?<Link href='/register'><span className='text-blue-500'>Register</span></Link></p>
            </div>
        </div>
    );
};

export default LoginPage;