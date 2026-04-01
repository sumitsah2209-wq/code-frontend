import Footer from '@/components/ui/footer/footer'
import Nav from '@/components/ui/header/nav'
import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Nav />
            {children}
            <Footer />
        </div>
    )
}

export default Layout