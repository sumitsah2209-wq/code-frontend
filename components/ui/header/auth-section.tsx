'use client'
import { logout } from '@/api/auth.api'
import { AuthContext } from '@/context/auth.context'
import { IUser } from '@/types/auth.types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useContext } from 'react'
import toast from 'react-hot-toast'

const AuthSection = () => {
    const { user } = useContext(AuthContext)
    return (
        <div>
            {
                !user ?
                    <div>
                        <Link href={'/login'} className='h-14 px-6 bg-primary text-white py-2.5 rounded-sm font-bold tracking-wider'>Login</Link>
                    </div> :
                    <ProfileSection user={user} />
            }

        </div>
    )
}


const ProfileSection = ({ user }: { user: IUser }) => {
    const router = useRouter()
    const query = useQueryClient()
    const { mutate, isPending } = useMutation({
        mutationFn: logout,
        onSuccess: (response) => {
            toast.success(response.message)
            router.replace('/')
            query.invalidateQueries({
                queryKey: ['get-profile']
            })

        },
        onError: (error) => {
            toast.error(error.message)
        }

    })



    return (
        <div className='flex items-center gap-2'>
            {/* image */}
            <div className='h-12 w-12 rounded-full overflow-clip border-2 border-primary'>
                <Image
                    src={user.profile_image.path}
                    alt='profile image'
                    height={200}
                    width={200}
                    className='h-full w-full object-cover'
                />
            </div>
            {/*  */}
            <div className='tracking-wider '>
                <p className='text-[16px] font-semibold'>{user.first_name + ' ' + user.last_name}</p>
                <p onClick={() => { mutate() }} className='text-red-500 text-[14px] cursor-pointer'>Logout</p>
            </div>
        </div>
    )
}

export default AuthSection