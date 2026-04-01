
'use client'
import Input from '../ui/inputs/input'
import Button from '../ui/buttons/button'
import { useForm } from 'react-hook-form'

const RegisterForm = () => {

    const { register } = useForm({
        defaultValues: {
            first_name: '',
            last_name: '',
            email: '',
            password: '',
            confirm_password: '',
            phone: ''

        }
    })

    return (
        <div className='mt-6' >
            <form className='flex flex-col gap-8'>
                <div className='flex flex-col gap-3'>
                    {/* first name */}
                    <Input
                        label='First Name'
                        register={register}
                        name={'first_name'}
                        id='first_name'
                        placeholder='John'
                        required={true}
                    />
                    {/* last name */}
                    <Input
                        label='Last Name'
                        register={register}
                        name={'last_name'}
                        id='last_name'
                        placeholder='Doe'
                        required
                    />
                    {/* email */}
                    <Input
                        label='Email'
                        id='email'
                        register={register}
                        name={'email'}
                        placeholder='johndoe@gmail.com'
                        required
                    />
                    {/* password */}
                    <Input
                        label='Password'
                        id='password'
                        register={register}
                        name={'password'}
                        type='password'
                        placeholder='enter password'
                        required

                    />
                    {/* confirm password */}
                    <Input
                        label='Confirm Password'
                        id='c_password'
                        register={register}
                        name={'confirm_password'}
                        type='password'
                        placeholder='retype password'
                        required

                    />
                    <Input
                        label='Phone'
                        id='phone'
                        register={register}
                        name={'phone'}
                        placeholder='9876565434'
                    />
                </div>
                {/* button */}
                <Button
                    type='submit'
                    label='Create'
                />
            </form>
        </div>
    )
}

export default RegisterForm
