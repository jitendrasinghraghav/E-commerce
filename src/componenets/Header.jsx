import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='bg-amber-500 flex  text-4xl gap-20 p-2'>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
    </div>
  )
}

export default Header