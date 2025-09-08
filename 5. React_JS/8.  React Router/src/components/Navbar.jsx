// rafce for below lines of Code
import React from 'react'
// For below lines, Write import link
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <nav>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/"><li>Home</li></NavLink>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/about"><li>About</li></NavLink>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/login"><li>Login</li></NavLink>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/user"><li>User</li></NavLink>
            </nav>
        </div>
    )
}

export default Navbar
