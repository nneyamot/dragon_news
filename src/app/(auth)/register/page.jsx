'use client'
import { authClient } from '@/lib/auth-client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaRegEyeSlash } from 'react-icons/fa';

const RegisterPage = () => {
    const [showPassword, setShowPassword] = useState(false);

    const { register,
        handleSubmit, formState: { errors }, } = useForm();

    const handleFormFunction = async (data) => {
        const { name, email, password } = data;
        console.log(name, email, password)
        const { data: res, error } = await authClient.signUp.email({
            name: name,
            email: email,
            password: password,
            fallBack: '/',

        })
        console.log(res, error);
        if (res) {
            alert(res.message)
        }
        if (error) {
            alert(error.message);
        }


    }

    return (
        <div className='container mx-auto min-h-[100vh]  bg-slate-100 flex justify-center items-center '>
            <div className='bg-white p-6 space-y-5 rounded-2xl'>
                <h1 className='font-bold text-xl mb-5'>Register Your Account</h1>

                <form onSubmit={handleSubmit(handleFormFunction)}>

                    <fieldset className="fieldset w-full">
                        <legend className="fieldset-legend">Name</legend>
                        <input type="name" className="input" placeholder="Type your name" {...register("name", { required: true })} />
                        {
                            errors.name && <p className='text-red-600'> name is required </p>
                        }
                    </fieldset>


                    <fieldset className="fieldset w-full">
                        <legend className="fieldset-legend">Email</legend>
                        <input type="email" className="input" placeholder="Type your Email" {...register("email", { required: true })} />
                        {
                            errors.email && <p className='text-red-600'> email is required </p>
                        }
                    </fieldset>

                    <fieldset className="fieldset w-full relative">
                        <legend className="fieldset-legend">Password</legend>
                        <input type="password" className="input" placeholder="Type your password" {...register("password", { required: true })} />
                        {
                            errors.password && <p className='text-red-600'> password is required </p>
                        }
                        <span onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-4 cursor-pointer'>
                            {showPassword ? <FaEye ></FaEye> : <FaRegEyeSlash />
                            }
                        </span>

                    </fieldset>
                    <button className='btn bg-slate-800 text-white w-full mt-5'>Register</button>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;