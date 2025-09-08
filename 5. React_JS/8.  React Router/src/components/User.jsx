// rafce for below lines of Code
import React from 'react'
// import useParams for below lines of Code
import { useParams } from 'react-router-dom'

const User = () => {
    const params = useParams()

    return (
        <div>
            I am user {params.username}
        </div>
    )
}

export default User
