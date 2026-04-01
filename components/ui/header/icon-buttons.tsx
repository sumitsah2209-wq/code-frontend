import Link from 'next/link';
import React from 'react'
import { CiHeart } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";
const IconButtons = () => {
    return (
        <div className='flex gap-3'>
            {/* wishlist */}
            <Link href={'/wishlist'}>
                <CiHeart size={26} />
            </Link>
            {/* cart */}
            <Link href={'/cart'}>
                <IoBagHandleOutline size={22} />
            </Link>
        </div>
    )
}

export default IconButtons