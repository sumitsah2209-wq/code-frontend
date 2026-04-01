'use client'

import ComponentHeading from '@/components/common/component-heading-section'
import CategoryList from './category-list'
import { useQuery } from '@tanstack/react-query'
import { getCategories } from '@/api/category.api'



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
                isLoading ? <div>
                    <p>Loading</p>
                </div> : <CategoryList categories={data?.data} />
            }
        </div>

    )
}

export default CategorySection