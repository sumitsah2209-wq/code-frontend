import ComponentHeading from '@/components/common/component-heading-section'
import React from 'react'
import FeaturedList from './list'

const FeaturedProductSection = () => {
    return (
        <div className='px-10 py-6'>
            <ComponentHeading
                title='Featured Products'
                subTitle='Explore our featured products'
                link='#'
            />
            {/* list */}
            <FeaturedList />
        </div>

    )
}

export default FeaturedProductSection