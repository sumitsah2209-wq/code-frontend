import Link from 'next/link'
import React from 'react'

const AuthSection = () => {
    return (
        <div>
            <Link href={'/login'} className='h-14 px-6 bg-primary text-white py-2.5 rounded-sm font-bold tracking-wider'>Login</Link>
        </div>
    )
}

export default AuthSection