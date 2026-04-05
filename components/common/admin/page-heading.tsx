import Link from 'next/link'
import React from 'react'

interface IProps {
    title: string,
    link?: string
    linkText?: string
}

const PageHeading = ({ title, link, linkText }: IProps) => {
    return (
        <div className='flex justify-between h-16 shadow items-center px-4 rounded' >
            <p className='text-primary-text font-semibold'>{title}</p>
            {link && <Link href={link} className='text-white font-bold px-6 py-2 bg-primary rounded hover:bg-primary/80 transition-all duration-300'>
                {linkText ?? 'Go to Next Page'}
            </Link>}
        </div>
    )
}

export default PageHeading