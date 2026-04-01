'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { CgMenuGridO, CgProductHunt } from "react-icons/cg";
import { IoPricetagOutline } from "react-icons/io5";
import { MdOutlineBrandingWatermark, MdOutlinePeople } from "react-icons/md";

const links: {
    link: string,
    label: string,
    icon: React.ReactNode
}[] = [
        {
            label: 'Dashboard',
            link: '/admin',
            icon: <CgMenuGridO size={22} />
        },
        {
            label: 'Categories',
            link: '/admin/categories',
            icon: <IoPricetagOutline size={20} />
        },
        {
            label: 'Brands',
            link: '/admin/brands',
            icon: <MdOutlineBrandingWatermark size={22} />
        },
        {
            label: 'Products',
            link: '/admin/products',
            icon: <CgProductHunt size={22} />
        },
        {
            label: 'Users',
            link: '/admin/users',
            icon: <MdOutlinePeople size={22} />
        }

    ]

const SidebarLinks = () => {

    const pathname = usePathname()
    console.log(pathname)

    return (
        <div className='flex flex-col gap-2'>
            {
                links.map((item) => {
                    const isActive = item.link === pathname

                    return (
                        <Link key={item.link} href={item.link} className={`flex items-center gap-1 px-1  py-2 rounded font-semibold  hover:bg-primary/80 hover:text-white transition-all duration-300 ${isActive ? ' bg-primary text-white' : ''}`}>
                            {item.icon}
                            <p className='text-[14px]'>{item.label}</p>

                        </Link>
                    )
                })
            }
        </div>
    )
}

export default SidebarLinks