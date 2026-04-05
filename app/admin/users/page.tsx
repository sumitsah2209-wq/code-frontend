import UserTable from '@/components/admin/users/list'
import PageHeading from '@/components/common/admin/page-heading'
import React from 'react'

const UserPage = () => {
    return (
        <main>
            <PageHeading
                title='Users'
            />
            <UserTable />
        </main>
    )
}

export default UserPage