import Link from 'next/link'
import React from 'react'

const navlinks = [
    {
        label: 'Home',
        link: '/',

    },
    {
        label: 'Products',
        link: '/products',

    },
    {
        label: 'Contact Us',
        link: '/contact-us',

    },
    {
        label: 'About Us',
        link: '/about-us',

    }

]

const NavLinks = () => {
    return (
        <div className='flex gap-3 tracking-wider'>
            {
                navlinks.map((item) => {
                    return (<Link key={item.link} href={item.link} className={`hover:text-primary`}>
                        {item.label}
                    </Link>)
                })
            }

        </div>
    )
}

export default NavLinks