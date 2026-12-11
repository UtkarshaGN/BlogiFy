import React from 'react'
import {assets} from '../assets/assets'
import { useNavigate } from 'react-router-dom'
function Navbar() {

    //for navigate to other page
    const navigate = useNavigate()
  return (
    <>
   
      <div className='max-w-[1320px]  py-5 mx-auto flex justify-between items-center'>
       <img  onClick={()=>navigate('/')} src={assets.logo} alt="logo"  className='w-32 sm:w-44 cursor-pointer'/>
       <button onClick={()=>navigate('/admin')} className='py-3 px-5 rounded-2xl text-sm bg-[#24160F] text-white border-0 cursor-pointer'>Login</button>
        </div>
      
    </>
  )
}

export default Navbar
