'use client'
import Image from 'next/image'
import React, { useContext } from 'react'
import NavLinks from './nav-links'
import IconButtons from './icon-buttons'
import AuthSection from './auth-section'
import { AuthContext } from '@/context/auth.context'

const Nav = () => {
    const { user } = useContext(AuthContext)
    return (
        <nav className='h-16  px-16 shadow flex justify-between items-center'>
            {/* logo */}
            <div className='h-14 w-18'>
                <Image
                    src={'/logo.svg'}
                    alt={'logo'}
                    height={500}
                    width={500}
                    className='h-full w-full'
                />
            </div>
            {/* links */}
            <NavLinks />
            {/* auth */}
            <div className='flex items-center gap-5'>
                {user && <IconButtons />}
                <AuthSection />
            </div>
        </nav>

    )
}

export default Nav