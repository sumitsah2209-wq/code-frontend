import Link from 'next/link'
import React from 'react'
import { FiTrash2 } from 'react-icons/fi'
import { TbEdit } from 'react-icons/tb'

interface IProps {
    editLink: string;
    onDelete?: () => void
}
const ActionButtons = ({ editLink, onDelete }: IProps) => {
    return (
        <div className='flex gap-2 items-center'>
            <Link href={editLink} className='cursor-pointer' title='Edit category'>
                <TbEdit className='text-blue-600' size={25} />
            </Link>
            <button onClick={onDelete} className='cursor-pointer' title='Delete category'>
                <FiTrash2 className='text-red-500' size={24} />
            </button>
        </div>
    )
}

export default ActionButtons