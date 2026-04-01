/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC } from 'react'
import { UseFormRegister } from 'react-hook-form'
import { LuAsterisk } from 'react-icons/lu'

type IProps = {
    label: string,
    id: string,
    placeholder?: string,
    type?: 'text' | 'password' | 'number'
    required?: boolean,
    register: UseFormRegister<any>
    name: string,
    error?: string
}

const Input: FC<IProps> = ({ error, name, label, id, placeholder = 'start typing here...', type = 'text', required = false, register }) => {
    return (
        <div className='flex flex-col gap-1'>

            <div className='flex ' >
                <label className='text-[14px]  text-secondary-text font-semibold' htmlFor={id}>
                    {label}
                </label>
                {required && <LuAsterisk className='text-red-500' size={12} />}
            </div>
            <div className='flex flex-col'>
                <input
                    className={`p-2 py-2.5 border    rounded-sm  text-[14px] placeholder:text-[14px] ${error ? 'border-red-500 focus:outline-red-500' : 'border-secondary-text/50 focus:outline-primary/50'}`}
                    id={id} placeholder={placeholder} type={type}
                    {...register(name)}
                />
                <small className='text-red-500 h-1 mb-1'>{error}</small>
            </div>
        </div>
    )
}

export default Input