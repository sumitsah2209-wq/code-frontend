import Image from 'next/image'
import React from 'react'
import SidebarLinks from './sidebar-links'

const Sidebar = () => {
    return (
        <div className='w-60 border-r border-primary/30 flex flex-col'>
            {/* logo */}
            <div className='h-16 w-18 flex justify-center mx-auto '>
                <Image
                    src={'/logo.svg'}
                    alt={'logo'}
                    height={500}
                    width={500}
                    className='h-full w-full'
                />
            </div>
            {/* nav links */}
            <div className='flex-1 border-t border-primary/30 px-2 py-2'>

                <SidebarLinks />
            </div>
        </div>
    )
}

export default Sidebar