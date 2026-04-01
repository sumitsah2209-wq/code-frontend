import React from 'react'

type IProps = {
    label: string,
    type?: 'submit' | 'button' | 'reset'
    disabled?: boolean
}

const Button = ({ label, type = 'button', disabled = false }: IProps) => {
    return (
        <button
            disabled={disabled}
            type={type}
            className='bg-primary w-full  py-3 text-white font-bold rounded-md cursor-pointer disabled:cursor-not-allowed disabled:bg-primary/50'
        >
            {label}
        </button>
    )
}

export default Button