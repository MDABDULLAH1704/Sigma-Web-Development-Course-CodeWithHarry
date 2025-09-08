// rafce for below lines of Code
import React from 'react'
// import useContext then Enter for below line of Code
import { useContext } from 'react'
import { counterContext } from '../context/context'

const Component1 = () => {
    const value = useContext(counterContext)

    return (
        <div>
            {value.count}
        </div>
    )
}

export default Component1

