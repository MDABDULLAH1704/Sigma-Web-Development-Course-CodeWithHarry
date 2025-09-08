// Website Link :- https://nextjs.org/docs/app/api-reference/components/link
// rafce
import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className='flex justify-between px-4 bg-slate-800 text-white py-4'>
            <div className="logo font-bold">Facebook</div>
            <ul className='flex gap-6'>
                {/* We use Link for navigation so that page will not reload */}
                <Link href='/'><li>Home</li></Link>
                <Link href='/about'><li>About</li></Link>
                <Link href='/contact'><li>Contact</li></Link>
            </ul>
        </nav>
    )
}

export default Navbar