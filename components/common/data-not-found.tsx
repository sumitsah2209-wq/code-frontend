import React from 'react'
import { MdCloudOff } from "react-icons/md";
const DataNotFound = () => {
    return (
        <div className='min-h-40 flex flex-col justify-center items-center'>
            <MdCloudOff className='text-primary ' size={28} />
            <p className='text-[16px] text-primary-text'>Data not found</p>

        </div>
    )
}

export default DataNotFound