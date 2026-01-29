import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      <div className='flex justify-center gap-6 p-3 text-2xl font-semibold'>
        <Link to='/product/men'>Men</Link>
        <Link to='/product/women'>Women</Link>
        <Link to='/product/kids'>Kids</Link>
      </div>

        <Outlet/>
    </div>

  )
}

export default Product