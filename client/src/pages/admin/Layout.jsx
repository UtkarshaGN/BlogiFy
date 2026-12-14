import React from 'react'
import {assets} from '../../assets/assets'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar'
function Layout() {

const navigate = useNavigate()

  const logOut = ()=>{
    navigate('/')
  }
  
  return (
    <>
    <div className='py-6 px-6 bg-amber-400'>
      <div className='flex justify-between items-center'>
        <img onClick={()=>navigate('/')} src={assets.logo} alt="logo"  />
        <button onClick={logOut} className='bg-amber-800 text-white px-4 py-3 rounded-full cursor-pointer'>Log out</button>
      </div>
    </div>
 
     <div className='flex h-[calc(100vh-70px)]'>
 
 <Sidebar/>
 <Outlet/>
     </div>
</>
  )
}

export default Layout
