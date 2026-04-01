import RegisterForm from '@/components/forms/register.form'
import Link from 'next/link'
import React from 'react'

const RegisterPage = () => {
    return (
        <main className='min-h-screen flex justify-center items-center tracking-wider'>
            <section className='border border-primary min-h-100 min-w-100 shadow-md rounded-md p-6'>
                {/* heading */}
                {/* sub heading */}
                <div>
                    <h1 className='text-center text-2xl font-bold text-primary-text'>Create Account</h1>
                    <p className='text-center text-[14px] text-secondary-text'>Create new account</p>
                </div>


                {/* form */}

                <RegisterForm />
                <p className='text-center mt-2 text-sm'>Already have an account?<Link className='text-blue-500 font-semibold px-1' href={'/login'}>Login</Link></p>

            </section>
        </main>
    )
}

export default RegisterPage
