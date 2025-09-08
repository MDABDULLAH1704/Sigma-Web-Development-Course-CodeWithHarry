// Website link:- https://nextjs.org/docs/app/api-reference/functions/generate-metadata
import React from 'react'

// or Dynamic metadata
export async function generateMetadata({ params }) {
    return {
        title: 'Admin Login',
    }
}

const page = () => {
    return (
        <div>
            Admin Login
            <p>Feel free to login as an Admin</p>
        </div>
    )
}
export default page

