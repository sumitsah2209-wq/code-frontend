'use client'

import ComponentHeading from '@/components/common/component-heading-section'
import React from 'react'
import FeaturedList from './list'
import { useQuery } from '@tanstack/react-query'
import { getFeaturedProducts } from '@/api/products.api'
import SectionLoading from '@/components/common/section-loading'
import DataNotFound from '@/components/common/data-not-found'

const FeaturedProductSection = () => {

    const { data, isLoading } = useQuery({
        queryFn: getFeaturedProducts,
        queryKey: ['featured-products']
    })


    return (
        <div className='px-10 py-6'>
            <ComponentHeading
                title='Featured Products'
                subTitle='Explore our featured products'
                link='#'
            />

            {
                isLoading && <SectionLoading />
            }
            {
                !isLoading && data && data.data.length === 0 && <DataNotFound />
            }
            {/* list */}
            {
                !isLoading && data && data.data.length > 0 && <FeaturedList products={data.data} />
            }
        </div>

    )
}

export default FeaturedProductSection