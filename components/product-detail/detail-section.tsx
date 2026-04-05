'use client'
import { IProduct } from '@/types/product.types'
import React, { useState } from 'react'
import { IoStar } from "react-icons/io5";
import { TbCurrencyRupeeNepalese } from 'react-icons/tb';
import QuantityInput from './quantity-input';
interface IProps {
    product: IProduct
}

const DetailSection = ({ product }: IProps) => {
    const [quantity, setQuantity] = useState(1)
    return (
        <div className='py-2 px-5 text-[16px] shadow h-full tracking-wider'>
            {/* name */}
            <div className='flex justify-between items-center'>
                <p className='font-bold text-gray-700 '>{product.name}</p>
                <div className='flex gap-1 items-center'>
                    <IoStar className='text-yellow-500' size={20} />
                    <p className='text-[14px]'>(4.5)</p>
                </div>
            </div>
            <div className='flex gap-2 items-center text-[13px] mt-3'>
                <TbCurrencyRupeeNepalese className='' />
                <p className='font-bold text-primary'>{product.price}</p>
            </div>
            {/* category */}
            <div className='flex gap-2 items-center mt-3'>
                <p className='px-3 py-1 border border-gray-200 rounded bg-blue-100 text-[12px]'>{product.category?.name}</p>
                <p className='px-3 py-1 border border-gray-200 rounded bg-blue-100 text-[12px]'>{product.brand?.name}</p>
            </div>
            {/* quantity input */}
            <div className='flex flex-col gap-1 mt-2'>
                <p>Quantity:</p>
                <QuantityInput value={quantity} />
            </div>
            {/* description */}
            <p className='line-clamp-4 tracking-wider text-gray-500 text-[13px] mt-6'>{product.description}</p>


            {/* buttons */}
            <div className='flex gap-3 mt-6'>
                <button className='bg-black/80 text-white flex-1 py-3 font-bold rounded cursor-pointer'>Add to Cart</button>
                <button className=' text-black-80 border border-black/80 flex-1 py-3 font-bold rounded cursor-pointer'>Add to Wishlist</button>
            </div>
        </div>
    )
}

export default DetailSection