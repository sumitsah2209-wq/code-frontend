import Footer from '@/components/ui/footer/footer'
import AdminHeader from '@/components/ui/header/admin'
import Nav from '@/components/ui/header/nav'
import Sidebar from '@/components/ui/sidebar'
import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className='flex h-screen w-full'>
            <Sidebar />
            <div className='w-full'>
                <AdminHeader />
                <div className='p-5'>

                    {children}
                </div>
            </div>
        </main>
    )
}

export default Layout