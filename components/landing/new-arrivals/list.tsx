import ProductCard from '@/components/common/product.card'
import { IProduct } from '@/types/product.types'
import React from 'react'

const product: IProduct = {
    _id: 'hduf823428sduhf',
    name: 'Test Product',
    description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur dolorem officia saepe vitae dolore dicta illum voluptas nesciunt asperiores eaque beatae quos, impedit, tenetur explicabo molestias cum nobis iste error!',
    cover_image: {
        path: '/hero.jpg',
        public_id: '',
        _id: ""
    },
    price: "1200",
    stock: 10
}

const NewArrivalList = () => {
    return (
        <div className='mt-5 grid grid-cols-5 gap-5'>
            {/* card */}
            <ProductCard product={product} />
            <ProductCard product={product} />
            <ProductCard product={product} />
            <ProductCard product={product} />
            <ProductCard product={product} />
        </div>
    )
}

export default NewArrivalList