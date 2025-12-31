import React from 'react'
import Link from 'next/link'


const Navbar = () => {
  return (
    <div className="  w-full h-16 bg-sky-500 shadow-md  flex item-center justify-around"
>

<Link href="/">Home</Link> 
<Link href="/about">About Page</Link> 
<Link href="/contact"> Contact Us </Link>


    </div>
  )
}

export default Navbar