'use client'

import React from 'react'
import Input from '../ui/inputs/input'
import { useForm } from 'react-hook-form'
import Button from '../ui/buttons/button'
import { yupResolver } from '@hookform/resolvers/yup'
import { verifyAccountSchema } from '@/schema/auth.schema'
import { VerifyInput } from '@/types/auth.types'
import { useMutation } from '@tanstack/react-query'
import { verifyAccount } from '@/api/auth.api'
import toast from 'react-hot-toast'

const VerifyAccountForm = () => {

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            email: '',
            otp: ''
        },
        resolver: yupResolver(verifyAccountSchema)
    })

    const { mutate, isPending } = useMutation({
        mutationFn: verifyAccount,
        onSuccess: (response) => {
            console.log(response)
            toast.success(response.message)
        },
        onError: (error) => {
            console.log(error)
            toast.error(error.message)

        }
    })

    // on form submit
    const onSubmit = (formData: VerifyInput) => {
        console.log(formData)
        mutate(formData)

    }

    return (
        <div className='mt-6'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-2'>
                <Input
                    label='Email'
                    id='email'
                    name='email'
                    type='text'
                    placeholder='johndoe@gmail.com'
                    register={register}
                    error={errors.email?.message}
                    required
                />
                <Input
                    label='Otp'
                    id='otp'
                    name='otp'
                    type='text'
                    placeholder='987687'
                    register={register}
                    error={errors.otp?.message}
                    required
                />
                <div className='mt-3'>

                    <Button
                        label={isPending ? 'Verifying' : 'Verify'}
                        type='submit'
                        disabled={isPending}
                    />
                </div>

            </form>
        </div>
    )
}

export default VerifyAccountForm