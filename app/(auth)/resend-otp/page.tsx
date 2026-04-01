import ResendOtpForm from '@/components/forms/resend-otp.form'
import Link from 'next/link'
import React from 'react'

const VerifyPage = () => {
    return (
        <main className='min-h-screen flex justify-center items-center tracking-wider'>
            <section className='border border-primary min-h-60 min-w-100 shadow-md rounded-md p-6'>
                {/* heading */}
                {/* sub heading */}
                <div>
                    <h1 className='text-center text-2xl font-bold text-primary-text'>Resend OTP</h1>
                    <p className='text-center text-[14px] text-secondary-text'>Request a new OTP</p>
                </div>
                {/* form */}
                <ResendOtpForm />


                {/* link */}
                {/* login  */}
                {/* resend otp */}
                <div className='flex mt-4 gap-2 justify-center'>
                    <Link href={'/login'}><p className='text-blue-500'>Login</p></Link>
                    <Link href={'/verify-account'}>
                        <p className='text-primary font-semibold'>Verify Account</p>
                    </Link>
                </div>

            </section>
        </main>
    )
}

export default VerifyPage