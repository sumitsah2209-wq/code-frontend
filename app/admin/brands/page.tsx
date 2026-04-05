import BrandTable from '@/components/admin/brands/list'
import PageHeading from '@/components/common/admin/page-heading'
import React from 'react'

const BrandsPage = () => {
    return (
        <main>
            <PageHeading
                title='Brands'
                link='/admin/brands/create'
                linkText='Add Brand'
            />
            <BrandTable />
        </main>
    )
}

export default BrandsPage