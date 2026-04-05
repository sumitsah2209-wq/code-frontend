import CategoryTable from '@/components/admin/categories/list'
import PageHeading from '@/components/common/admin/page-heading'
import React from 'react'

const CategoryPage = () => {
    return (
        <main>
            <PageHeading
                title='Categories'
                link='/admin/categories/create'
                linkText='Add Category'
            />
            <CategoryTable />
        </main>
    )
}

export default CategoryPage