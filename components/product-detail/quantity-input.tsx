import React from 'react'

interface IProps {
    value: number
}

const QuantityInput = ({ value }: IProps) => {
    return (

        <div className='flex border items-center border-gray-200 w-fit  h-12 rounded'>
            <button className='text-center h-full text-[20px] cursor-pointer aspect-square border-r border-gray-200'>-</button>
            <input value={value} placeholder='1' defaultValue={1} min={1} className='h-full border-0 focus:outline-0 text-center' />
            <button className='text-center h-full text-[20px] cursor-pointer aspect-square border-l border-gray-200'>+</button>
        </div>

    )
}

export default QuantityInput