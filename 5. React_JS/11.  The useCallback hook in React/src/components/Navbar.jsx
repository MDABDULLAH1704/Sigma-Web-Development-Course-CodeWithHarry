// For below lines of Code, Write rafce
import React from 'react'
import { memo } from 'react'

const Navbar = ({ adjective, getAdjective }) => {
    console.log("Navbar is rendered")

    return (
        <div>
            I am a {adjective} Navbar
            <br />
            <button onClick={() =>  getAdjective() }> {getAdjective()} </button> 
            {/* <button onClick={() => getAdjective()}>Click</button>  */} 
        </div>
    )
}

export default memo(Navbar)
