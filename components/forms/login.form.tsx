'use client'
import Input from '../ui/inputs/input'
import Button from '../ui/buttons/button'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { loginSchema } from '@/schema/auth.schema'
import { ILogin } from '@/types/auth.types'
import { useMutation } from '@tanstack/react-query'
import { login } from '@/api/auth.api'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'


const LoginForm = () => {
    const router = useRouter()

    const { register, handleSubmit, formState: { errors } } = useForm<ILogin>({
        defaultValues: {
            email: '',
            password: ''
        },
        resolver: yupResolver(loginSchema)
    })


    const { mutate, isPending, error, isError } = useMutation({
        mutationFn: login,
        onSuccess: (response) => {
            toast.success(response.message)
            router.replace('/')

        },
        onError: (error) => {
            toast.error(error.message)
        }
    })


    console.log(isError, error)
    // onsubmit
    const onSubmit = async (data: ILogin) => {
        console.log(data)
        mutate(data)

    }


    return (
        <div className='mt-6' >
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-8'>
                <div className='flex flex-col gap-3'>
                    {/* email */}

                    <Input
                        label='Email'
                        name={'email'}
                        id='email'
                        placeholder='johndoe@gmail.com'
                        register={register}
                        error={errors.email?.message}
                        required
                    />

                    {/* password */}
                    <Input
                        label='Password'
                        name={'password'}
                        id='password'
                        type='password'
                        placeholder='enter password'
                        register={register}
                        error={errors.password?.message}
                        required

                    />
                    {isError && error && <p className='text-red-500 p-2 bg-red-100 rounded-sm '>{error.message}</p>}

                </div>
                {/* button */}
                <Button
                    disabled={isPending}
                    label={isPending ? 'Logging In' : 'Login'}
                    type='submit'
                />

            </form>
        </div>
    )
}

export default LoginForm