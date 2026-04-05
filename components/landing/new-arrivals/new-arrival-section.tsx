'use client'
import ComponentHeading from '@/components/common/component-heading-section'
import NewArrivalList from './list'
import { useQuery } from '@tanstack/react-query'
import { getNewArrivals } from '@/api/products.api'
import SectionLoading from '@/components/common/section-loading'
import DataNotFound from '@/components/common/data-not-found'

const NewArrivals = () => {
    const { data, isLoading } = useQuery({
        queryFn: getNewArrivals,
        queryKey: ['featured-products']
    })

    return (
        <div className='px-10 py-6'>
            <ComponentHeading
                title='New Arrivals'
                subTitle='Explore our newly added products'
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
                !isLoading && data && data.data.length > 0 && <NewArrivalList products={data.data} />
            }
        </div>
    )
}

export default NewArrivals