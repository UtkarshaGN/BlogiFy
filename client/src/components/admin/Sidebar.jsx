import React from 'react'
import { NavLink } from 'react-router-dom'
import {assets} from '../../assets/assets'
export default function Sidebar() {
  return (
    <div className='flex flex-col min-h-full border-r border-gray-200 pt-4'>
      <NavLink to="/admin" end
  className={({ isActive }) =>
    isActive
      ? "flex items-center gap-3 py-2 px-6 cursor-pointer bg-amber-200 border-r-4 border-amber-300"
      : "flex items-center gap-3 py-2 px-6 cursor-pointer"
  }
><img  className ='w-6'src={assets.home_icon} alt="" />
<p className=' text-xl p-4 cursor-pointer font-semibold'>  Dashboard</p>
</NavLink>

      <NavLink to='/admin/addBlog' className={({isActive})=>
    isActive? "flex flex-center gap-3 py-2 px-6 cursor-pointer bg-amber-200 border-r-4 border-amber-300"
    : "flex items-center gap-3 py-2 px-6 cursor-pointer"}   >
        <img  className ='w-6'src={assets.add_icon} alt="" />
         <p className=' text-xl p-4 cursor-pointer font-semibold'>Add Blogs</p>
      </NavLink>

      <NavLink  to='/admin/listBlog'  className={({isActive})=>
    isActive? "flex flex-center gap-3 py-2 px-6 cursor-pointer bg-amber-200 border-r-4 border-amber-300"
    : "flex items-center gap-3 py-2 px-6 cursor-pointer"}   > 
        <img  className ='w-6'src={assets.list_icon} alt="" />
         <p className=' text-xl p-4 cursor-pointer font-semibold'>Blog Lists</p>
      </NavLink>

       <NavLink  to='/admin/comments'  className={({isActive})=>
    isActive? "flex flex-center gap-3 py-2 px-6 cursor-pointer bg-amber-200 border-r-4 border-amber-300"
    : "flex items-center gap-3 py-2 px-6 cursor-pointer"}   > 
        <img  className ='w-6'src={assets.comment_icon} alt="" />
         <p className=' text-xl p-4 cursor-pointer font-semibold'>Comments</p>
      </NavLink>
    </div>
  )
}
