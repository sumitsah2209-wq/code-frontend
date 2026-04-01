import { ICategory } from '@/types/category.types'
import Image from 'next/image'
import React from 'react'

type Props = {
    category: ICategory
}

const CategoryCard = ({ category }: Props) => {
    return (
        <div className='border border-primary/30 h-16 px-2 py-1 rounded-sm min-w-80 flex items-center gap-2 tracking-wider shadow bg-blue-50'>
            {/* image */}
            {/* <div className='h-14 aspect-square rounded-sm'>
                <Image
                    src={category.image.path}
                    alt={category.name}
                    height={300}
                    width={300}
                    className='h-full w-full rounded-sm'
                />

            </div> */}
            <div>

                {/* name */}
                <p className='text-gray-600 font-semibold text-[14px]'>{category.name}</p>
                {/* description */}
                <p className='text-[12px] text-gray-500 line-clamp-2  '>{category.description}</p>
            </div>
        </div>
    )
}

export default CategoryCard