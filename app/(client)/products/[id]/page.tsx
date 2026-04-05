import ProductDetailComponent from '@/components/product-detail'
import React from 'react'



const ProductDetailPage = async ({
    params,
}: {
    params: Promise<{ id: string }>
}) => {
    const { id } = await params
    console.log(id)
    return (
        <main>
            <ProductDetailComponent id={id} />
        </main>
    )
}

export default ProductDetailPage