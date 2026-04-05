'use client'
import { IProduct } from '@/types/product.types'
import Image from 'next/image'
import React from 'react'
import { TbCurrencyRupeeNepalese } from "react-icons/tb";
import { FaRegHeart } from "react-icons/fa6";
import Button from '../ui/buttons/button';
import Link from 'next/link';
import { useMutation } from '@tanstack/react-query';
import { addToWishlist } from '@/api/wishlist.api';
import toast from 'react-hot-toast';
interface IProps {
    product: IProduct
}
const ProductCard = ({ product }: IProps) => {

    const { mutate, isPending } = useMutation({
        mutationFn: addToWishlist,
        mutationKey: ['add-to-wishlist'],
        onSuccess: (response) => {
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })


    return (
        <div className='w-65 border border-primary/20  rounded p-2 relative' >
            {/*add to wishlist button */}
            <button onClick={() => { mutate(product._id) }} disabled={isPending} className='absolute right-3 top-3 cursor-pointer disabled:cursor-not-allowed'>
                <FaRegHeart
                    size={23}
                    className='text-primary'
                    title='add to wishlist'
                />
            </button>
            {/* image */}
            <div className='h-45 rounded'>
                <Image
                    src={product.cover_image.path}
                    alt={product.name}
                    height={500}
                    width={500}
                    className='h-full w-full object-cover rounded'
                />
            </div>

            {/* detail */}
            <div className='my-3 flex flex-col gap-1'>
                <p className='font-semibold text-primary-text text-[16px]'>{product.name}</p>
                <div className='flex gap-2 items-center text-[13px]'>
                    <TbCurrencyRupeeNepalese className='' />
                    <p className='font-bold text-primary'>{product.price}</p>
                </div>
                {/* desc */}
                <p className='text-[12px] text-gray-500 line-clamp-3  '>{product.description}</p>

            </div>
            <Link href={`/products/${product._id}?name=${product.name}&desc=${product.description}`}
                className='mt-6'
            >
                <Button
                    label='View Detail' />
            </Link>
        </div>
    )
}

export default ProductCard