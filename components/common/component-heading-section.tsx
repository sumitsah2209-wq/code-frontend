import Link from 'next/link';
import React from 'react'
import { IoChevronDownOutline } from "react-icons/io5";

type Props = {
    title: string;
    subTitle: string,
    link?: string;

}

const ComponentHeading = ({ title, subTitle, link }: Props) => {
    return (
        <div className='flex items-center justify-between'>
            <div>
                <p className='text-lg font-bold text-gray-600'>{title}</p>
                <p className='text-[13px] text-gray-500'>{subTitle}</p>
            </div>
            {
                link && <Link href={link} className='flex items-center text-gray-500'>
                    <p className='text-[13px]'>Explore All</p>
                    <IoChevronDownOutline />
                </Link>
            }
        </div>
    )
}

export default ComponentHeading