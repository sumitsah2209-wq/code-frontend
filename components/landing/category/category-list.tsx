import React from 'react'
import CategoryCard from './card'
import { ICategory } from '@/types/category.types'


type IProps = {
    categories: ICategory[]
}

const CategoryList = ({ categories }: IProps) => {
    return (
        <div className='mt-6 grid grid-cols-4 gap-4'>

            {
                categories?.map(category => <CategoryCard key={category._id} category={category} />)
            }


        </div>
    )
}

export default CategoryList