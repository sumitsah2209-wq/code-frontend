import LoginForm from '@/components/forms/login.form'
import Link from 'next/link'



const LoginPage = () => {
    return (
        <main className='min-h-screen flex justify-center items-center tracking-wider'>
            <section className='border border-primary min-h-100 min-w-100 shadow-md rounded-md p-6'>
                {/* heading */}
                {/* sub heading */}
                <div>
                    <h1 className='text-center text-2xl font-bold text-primary-text'>Login</h1>
                    <p className='text-center text-[14px] text-secondary-text'>Login to your account</p>
                </div>
                {/* form */}

                <LoginForm />


                <p className='text-center mt-2 text-sm'>Don&apos;t have an account?<Link className='text-blue-500 font-semibold px-1' href={'/register'}>create</Link></p>
                <Link href={'/verify-account'}>
                    <p className='text-primary  text-center font-semibold'>Verify Account</p>
                </Link>

            </section>
        </main>
    )
}

export default LoginPage
