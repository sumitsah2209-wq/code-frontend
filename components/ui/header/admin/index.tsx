import React from 'react'
import AuthSection from '../auth-section'

const AdminHeader = () => {
    return (
        <div className=' h-16 py-2 flex justify-between items-center px-10 border-b border-primary/30'>
            {/* greeting */}
            <div>
                <p>Hello <span>Admin</span></p>
            </div>
            {/* auth section */}
            <AuthSection />
        </div>
    )
}

export default AdminHeader