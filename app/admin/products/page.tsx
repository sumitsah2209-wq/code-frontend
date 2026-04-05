import ProductTable from '@/components/admin/products/list'
import PageHeading from '@/components/common/admin/page-heading'
import React from 'react'

const ProductPage = () => {
    return (
        <main>
            <PageHeading
                title='Products'
                link='/admin/products/create'
                linkText='Add Product'
            />
            <ProductTable />
        </main>
    )
}

export default ProductPage