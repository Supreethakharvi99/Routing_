import React from 'react'
import { useNavigate } from 'react-router-dom'


const NavBar2 = () => {
      const navigate =  useNavigate()

  return (
    <div>
         <button 
       onClick={() => {
         navigate('/')
       }}
       className=' bg-emerald-800 px-4 py-2 rounded m-7 cursor-pointer active:scale-95 text-m font-bold'>Home Page</button>
       <button 
       onClick={() => {
        navigate(-1)
       }}
       className=' bg-emerald-800 px-4 py-2 rounded m-7 cursor-pointer active:scale-95 text-m font-bold'>Back</button>
       <button 
       onClick={() => {
        navigate(1)
       }}
       className=' bg-emerald-800 px-4 py-2 rounded m-7 cursor-pointer active:scale-95 text-m font-bold'>Next</button>
    </div>
  )
}

export default NavBar2