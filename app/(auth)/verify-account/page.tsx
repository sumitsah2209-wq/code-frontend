import VerifyAccountForm from '@/components/forms/vefify.form'
import Link from 'next/link'
import React from 'react'

const VerifyPage = () => {
    return (
        <main className='min-h-screen flex justify-center items-center tracking-wider'>
            <section className='border border-primary min-h-100 min-w-100 shadow-md rounded-md p-6'>
                {/* heading */}
                {/* sub heading */}
                <div>
                    <h1 className='text-center text-2xl font-bold text-primary-text'>Verify Account</h1>
                    <p className='text-center text-[14px] text-secondary-text'>Verify Account to Access your account</p>
                </div>
                {/* form */}
                <VerifyAccountForm />


                {/* link */}
                {/* login  */}
                {/* resend otp */}
                <div className='flex mt-4 gap-2 justify-center'>
                    <Link href={'/login'}><p className='text-blue-500'>Login</p></Link>
                    <Link href={'/resend-otp'}>
                        <p className='text-primary font-semibold'>resend otp</p>
                    </Link>
                </div>

            </section>
        </main>
    )
}

export default VerifyPage