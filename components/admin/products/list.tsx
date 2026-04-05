'use client'
import { getCategories } from '@/api/category.api'
import Table from '@/components/common/admin/table'
import { useQuery } from '@tanstack/react-query'
import { createColumnHelper } from '@tanstack/react-table'
import Image from 'next/image'
import { TbEdit } from "react-icons/tb";
import { FiTrash2 } from "react-icons/fi";
import Link from 'next/link'
import ActionButtons from '@/components/common/admin/action-buttons'
import { getBrands } from '@/api/brand.api'
import { getAllProducts } from '@/api/products.api'



const ProductTable = () => {

    const { isLoading, data } = useQuery({
        queryFn: getAllProducts,
        queryKey: ['get-all-products']
    })
    const columnHelper = createColumnHelper<any>()

    const columns = [
        columnHelper.accessor((row) => row.cover_image, {
            id: 'cover_image',
            cell: (info) => {
                console.log(info)
                return (
                    <div className=' h-14 aspect-square mx-auto py-1 rounded overflow-clip'>
                        <Image
                            src={info.getValue().path}
                            alt='category image'
                            height={100}
                            width={100}
                            className='h-full w-full object-cover rounded'
                        />
                    </div>
                )
            },
            header: () => <span>Logo</span>,
        }),
        columnHelper.accessor((row) => row.name, {
            id: 'name',
            cell: (info) => <i>{info.getValue()}</i>,
            header: () => <span>Name</span>,
        }),
        columnHelper.accessor((row) => row.price, {
            id: 'price',
            cell: (info) => <i>{info.getValue()}</i>,
            header: () => <span>Price(RS)</span>,
        }),
        columnHelper.accessor((row) => row.stock, {
            id: 'stock',
            cell: (info) => <i>{info.getValue()}</i>,
            header: () => <span>Stock(Pcs)</span>,
        }),
        columnHelper.accessor((row) => row.category, {
            id: 'category',
            cell: (info) => <i>{info.getValue().name}</i>,
            header: () => <span>Category</span>,
        }),
        columnHelper.accessor((row) => row.brand, {
            id: 'brand',
            cell: (info) => <i>{info.getValue().name}</i>,
            header: () => <span>Brand</span>,
        }),
        columnHelper.accessor((row) => row.description, {
            id: 'description',
            cell: (info) => <p className='max-w-60 line-clamp-2 mx-auto'>{info.getValue()}</p>,
            header: () => <span>Description</span>,
        }),

        columnHelper.accessor('Actions', {
            cell: (info) => <ActionButtons editLink={`/admin/categories/edit/${info.row.original._id}`} onDelete={() => { }} />
        }),
    ]


    return (
        <div>
            <Table
                columns={columns}
                data={data?.data ?? []}
            />
        </div>
    )
}

export default ProductTable