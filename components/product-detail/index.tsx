'use client'
import React from 'react'
import ImageCarousel from './carousel'
import DetailSection from './detail-section'
import { useQuery } from '@tanstack/react-query'
import { getProductById } from '@/api/products.api'

const ProductDetailComponent = ({ id }: { id: string }) => {

    const { isLoading, data } = useQuery({
        queryFn: () => { return getProductById(id) },
        queryKey: ['get-product-by-id']
    })

    const images = [
        {
            path: '/hero.jpg',
            _id: '1',
            public_id: '1'
        },
        {
            path: '/hero.jpg',
            _id: '1',
            public_id: '1'
        },
        {
            path: '/hero.jpg',
            _id: '1',
            public_id: '1'
        }
    ]

    if (isLoading) {
        return <div className='w-full h-100 flex justify-center items-center'>
            <p>Loading</p>

        </div>
    }

    return (
        <div className='grid grid-cols-12 gap-6 mt-10 px-10'>
            <div className='col-span-5 p-3 shadow'>

                <ImageCarousel images={data?.data?.images.length > 0 ? data?.data?.images : images} />
            </div>
            <div className='col-span-7'>

                <DetailSection product={data?.data} />
            </div>
        </div >
    )
}

export default ProductDetailComponent