'use client'

import ComponentHeading from '@/components/common/component-heading-section'
import CategoryList from './category-list'
import { useQuery } from '@tanstack/react-query'
import { getCategories } from '@/api/category.api'
import SectionLoading from '@/components/common/section-loading'
import DataNotFound from '@/components/common/data-not-found'



const CategorySection = () => {

    const { data, isLoading } = useQuery({
        queryFn: getCategories,
        queryKey: ['get-categories']

    })
    console.log(data)
    return (
        <div className='px-10 py-5'>
            <ComponentHeading
                title='Our Categories'
                subTitle='All featured categories'
                link='#'
            />
            {
                isLoading && <SectionLoading />
            }
            {
                !isLoading && data && data.data.length > 0 && <CategoryList categories={data?.data} />
            }
            {
                !isLoading && !data && data?.data?.length == 0 && <DataNotFound />
            }
        </div>

    )
}

export default CategorySection