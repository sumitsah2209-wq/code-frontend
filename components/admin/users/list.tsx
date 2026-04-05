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
import { getAllUsers } from '@/api/auth.api'



const UserTable = () => {

    const { isLoading, data } = useQuery({
        queryFn: getAllUsers,
        queryKey: ['get-all-users']
    })
    const columnHelper = createColumnHelper<any>()

    const columns = [
        columnHelper.accessor((row) => row.profile_image, {
            id: 'profile_image',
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
            header: () => <span>Image</span>,
        }),
        columnHelper.accessor((row) => row.first_name, {
            id: 'first_name',
            cell: (info) => <i>{info.getValue()}</i>,
            header: () => <span>First Name</span>,
        }),
        columnHelper.accessor((row) => row.last_name, {
            id: 'last_name',
            cell: (info) => <i>{info.getValue()}</i>,
            header: () => <span>Last Name</span>,
        }),
        columnHelper.accessor((row) => row.email, {
            id: 'email',
            cell: (info) => <i>{info.getValue()}</i>,
            header: () => <span>Email</span>,
        }),

        columnHelper.accessor((row) => row.role, {
            id: 'role',
            cell: (info) => <p className='max-w-60 line-clamp-2 mx-auto'>{info.getValue()}</p>,
            header: () => <span>Role</span>,
        }),
        columnHelper.accessor((row) => row.is_verified, {
            id: 'is_verified',
            cell: (info) => <p className='max-w-60 line-clamp-2 mx-auto'>{info.getValue() ? 'Yes' : 'No'}</p>,
            header: () => <span>Verified</span>,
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

export default UserTable